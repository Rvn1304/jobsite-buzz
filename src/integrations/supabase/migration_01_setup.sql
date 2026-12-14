-- 1. Create role enum
CREATE TYPE public.app_role AS ENUM ('admin', 'recruiter', 'candidate');

-- 2. User roles table (secure role storage)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (user_id, role)
);

-- 3. Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- 4. Security definer function for role checks
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN 
LANGUAGE sql 
STABLE 
SECURITY DEFINER
SET search_path = public
AS $$ 
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = _user_id AND role = _role
  ) 
$$;

-- 5. RLS policies for user_roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "System can insert roles"
ON public.user_roles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- 6. Add candidate-specific fields to profiles
ALTER TABLE public.profiles_candidate 
ADD COLUMN IF NOT EXISTS resume_url TEXT,
ADD COLUMN IF NOT EXISTS bio TEXT,
ADD COLUMN IF NOT EXISTS skills TEXT[],
ADD COLUMN IF NOT EXISTS linkedin_url TEXT;

-- 7. Saved jobs table
CREATE TABLE public.saved_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  job_id UUID REFERENCES public.jobs(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, job_id)
);

ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their saved jobs"
ON public.saved_jobs FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can save jobs"
ON public.saved_jobs FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unsave jobs"
ON public.saved_jobs FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- 8. Job applications table
CREATE TABLE public.job_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  job_id UUID REFERENCES public.jobs(id) ON DELETE CASCADE NOT NULL,
  status TEXT DEFAULT 'applied',
  cover_letter TEXT,
  resume_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, job_id)
);

ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their applications"
ON public.job_applications FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Recruiters can view applications for their jobs"
ON public.job_applications FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.jobs 
    WHERE jobs.id = job_applications.job_id 
    AND jobs.created_by = auth.uid()
  )
);

CREATE POLICY "Users can apply to jobs"
ON public.job_applications FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their applications"
ON public.job_applications FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_job_applications_updated_at
BEFORE UPDATE ON public.job_applications
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- 9. Job feeds configuration table
CREATE TABLE public.job_feeds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  feed_url TEXT NOT NULL,
  feed_type TEXT NOT NULL CHECK (feed_type IN ('rss', 'json', 'xml')),
  is_active BOOLEAN DEFAULT true,
  last_fetched_at TIMESTAMPTZ,
  jobs_count INTEGER DEFAULT 0,
  created_by UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.job_feeds ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Recruiters can view their feeds"
ON public.job_feeds FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'recruiter') AND auth.uid() = created_by);

CREATE POLICY "Recruiters can create feeds"
ON public.job_feeds FOR INSERT
TO authenticated
WITH CHECK (has_role(auth.uid(), 'recruiter') AND auth.uid() = created_by);

CREATE POLICY "Recruiters can update their feeds"
ON public.job_feeds FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'recruiter') AND auth.uid() = created_by);

CREATE POLICY "Recruiters can delete their feeds"
ON public.job_feeds FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'recruiter') AND auth.uid() = created_by);

-- 10. External jobs from feeds
CREATE TABLE public.external_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id UUID REFERENCES public.job_feeds(id) ON DELETE CASCADE NOT NULL,
  external_id TEXT,
  title TEXT NOT NULL,
  company_name TEXT,
  description TEXT,
  location TEXT,
  salary TEXT,
  employment_type TEXT,
  apply_url TEXT,
  posted_at TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(feed_id, external_id)
);

ALTER TABLE public.external_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view external jobs"
ON public.external_jobs FOR SELECT
USING (true);

CREATE POLICY "Recruiters can manage external jobs from their feeds"
ON public.external_jobs FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.job_feeds 
    WHERE job_feeds.id = external_jobs.feed_id 
    AND job_feeds.created_by = auth.uid()
  )
);

-- 11. Trigger to auto-assign role on signup based on metadata
CREATE OR REPLACE FUNCTION public.handle_new_user_role()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert role based on user metadata
  INSERT INTO public.user_roles (user_id, role)
  VALUES (
    NEW.id,
    CASE 
      WHEN NEW.raw_user_meta_data->>'role' = 'recruiter' THEN 'recruiter'::app_role
      ELSE 'candidate'::app_role
    END
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created_role
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user_role();
