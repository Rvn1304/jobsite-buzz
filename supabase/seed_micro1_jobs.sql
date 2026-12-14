-- SQL script to insert micro1 jobs
-- Run this in your Supabase SQL Editor to bypass RLS policies

WITH recruiter AS (
    -- Get the first user to assign jobs to (usually the admin/recruiter)
    SELECT id FROM auth.users ORDER BY created_at ASC LIMIT 1
)
INSERT INTO public.jobs (
    title,
    company_name, 
    company_website, 
    description,
    address_locality, 
    address_country, 
    employment_type, 
    is_remote, 
    salary_currency, 
    created_by,
    created_at,
    updated_at
)
SELECT 
    'Senior UI/UX Designer', 
    'micro1', 
    'https://micro1.ai', 
    'Job Title: Senior UI/UX Designer\nJob Type: Full-time\nLocation: Remote\nTimezone Requirement: Must have at least 4 hours overlap with PST\n\nAbout Us:\nmicro1 is the end-to-end human data infrastructure behind AGI.\n\nKey Responsibilities:\n- Own product design from concept to execution across web platforms.\n- Translate complex workflows into simple, intuitive user experiences.\n\nRequired Skills:\n- 4+ years of experience in UI/UX or Product Design.\n- Deep expertise in Figma.\n\nApply URL: https://jobs.micro1.ai/post/e241a14e-812e-49c0-8ab3-2acecaf9ccf1',
    'Remote',
    'Remote',
    'FULL_TIME',
    true,
    'USD',
    recruiter.id,
    now(),
    now()
FROM recruiter
WHERE NOT EXISTS (
    SELECT 1 FROM public.jobs WHERE title = 'Senior UI/UX Designer' AND company_name = 'micro1'
);

WITH recruiter AS (
    SELECT id FROM auth.users ORDER BY created_at ASC LIMIT 1
)
INSERT INTO public.jobs (
    title,
    company_name, 
    company_website, 
    description,
    address_locality, 
    address_country, 
    employment_type, 
    is_remote, 
    salary_currency, 
    created_by,
    created_at,
    updated_at
)
SELECT 
    'Investment Banking Modeling Analyst',
    'micro1',
    'https://micro1.ai',
    'Job Title: Investment Banking Modeling Analyst\nJob Type: Part-time and Full-time, Project-based\nLocation: Remote (US, UK, Canada)\n\nJob Summary:\nJoin our customer''s team as an Investment Banking Modeling Analyst.\n\nKey Responsibilities:\n- Convert complex investment banking and M&A processes into structured outputs.\n- Build, review, and annotate high-quality financial models.\n\nRequired Skills:\n- 2–7+ years of experience in Investment Banking/PE.\n- Expertise in DCF, LBO.\n\nApply URL: https://jobs.micro1.ai/post/8d3ae4eb-0be6-4d96-af37-4c17fb8a5155',
    'Remote (US, UK, Canada)',
    'Remote',
    'CONTRACTOR',
    true,
    'USD',
    recruiter.id,
    now(),
    now()
FROM recruiter
WHERE NOT EXISTS (
    SELECT 1 FROM public.jobs WHERE title = 'Investment Banking Modeling Analyst' AND company_name = 'micro1'
);
