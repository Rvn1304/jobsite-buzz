import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, MapPin, Building2, Clock, DollarSign, Briefcase, ExternalLink, Bookmark, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { sampleJobs } from "@/data/sampleJobs";
import { JobPostingSchema } from "@/lib/seo/JobPostingSchema";
import type { JobPosting } from "@/lib/seo/JobPostingSchema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { ShareMenu } from "@/components/ShareMenu";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import type { Tables } from "@/integrations/supabase/types";
import { fetchRemotiveJobs } from "@/services/remotiveService";
import { fetchRemoteOKJobs } from "@/services/remoteOkService";

type DbJob = Tables<"jobs">;

export const JobDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [dbJob, setDbJob] = useState<DbJob | null>(null);
  const [externalJob, setExternalJob] = useState<JobPosting | null>(null);
  const [loading, setLoading] = useState(true);

  const sampleJob = id ? sampleJobs.find((j) => j.id === id) : null;

  useEffect(() => {
    if (!sampleJob && id) {
      fetchDbJob(id);
    } else {
      setLoading(false);
    }
  }, [id, sampleJob]);

  const fetchDbJob = async (jobId: string) => {
    try {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("id", jobId)
        .maybeSingle();

      if (!error && data) {
        setDbJob(data);
        return;
      }
    } catch (error) {
      console.warn("Supabase unavailable for job details, checking external feeds:", error);
    }

    try {
      const [remotive, remoteOk] = await Promise.allSettled([
        fetchRemotiveJobs(),
        fetchRemoteOKJobs(),
      ]);
      const allExternal = [
        ...(remotive.status === "fulfilled" ? remotive.value : []),
        ...(remoteOk.status === "fulfilled" ? remoteOk.value : []),
      ];
      const match = allExternal.find((item: any) => String(item.id) === jobId);
      if (match) {
        setExternalJob({
          id: String(match.id),
          title: match.title || "Untitled Role",
          description: match.description || "",
          datePosted: match.posted && !isNaN(new Date(match.posted).getTime())
            ? new Date(match.posted).toISOString().split("T")[0]
            : new Date().toISOString().split("T")[0],
          employmentType: "FULL_TIME",
          hiringOrganization: {
            name: match.company || "Remote Company",
            logo: match.logo || undefined,
          },
          jobLocation: {
            addressLocality: match.location || "Remote",
            addressRegion: "",
            addressCountry: "Remote",
          },
          isRemote: true,
          directApply: false,
          applyUrl: match.apply_url || match.link || undefined,
        });
      }
    } catch (err) {
      console.error("Error fetching external job details:", err);
    } finally {
      setLoading(false);
    }
  };

  // Convert DB job to JobPosting format for schema
  const dbJobToJobPosting = (job: DbJob): JobPosting => ({
    id: job.id,
    title: job.title,
    description: job.description,
    datePosted: job.created_at.split("T")[0],
    validThrough: job.valid_through || undefined,
    employmentType: job.employment_type,
    hiringOrganization: {
      name: job.company_name,
      sameAs: job.company_website || undefined,
      logo: job.company_logo || undefined,
    },
    jobLocation: {
      addressLocality: job.address_locality,
      addressRegion: job.address_region || "",
      addressCountry: job.address_country,
    },
    isRemote: job.is_remote || false,
    baseSalary: (job.salary_min || job.salary_max) ? {
      currency: job.salary_currency || "USD",
      minValue: job.salary_min || undefined,
      maxValue: job.salary_max || undefined,
      unitText: (job.salary_unit as string) || "YEAR",
    } : undefined,
    directApply: true,
    applyUrl: job.company_website || undefined,
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const job = sampleJob || externalJob || (dbJob ? dbJobToJobPosting(dbJob) : null);

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Job Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The job you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/">
            <Button>
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const formatSalary = () => {
    if (!job.baseSalary) return null;
    const { minValue, maxValue, currency } = job.baseSalary;
    const formatter = new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    });
    if (minValue && maxValue) {
      return `${formatter.format(minValue)} - ${formatter.format(maxValue)}`;
    }
    return minValue ? formatter.format(minValue) : null;
  };

  const salaryUnitText = job.baseSalary?.unitText;
  const salaryUnitFull = salaryUnitText === "MONTH" ? "/month" : salaryUnitText === "HOUR" ? "/hr" : salaryUnitText === "WEEK" ? "/week" : salaryUnitText === "DAY" ? "/day" : "/year";
  const salaryUnitShort = salaryUnitText === "MONTH" ? "/mo" : salaryUnitText === "HOUR" ? "/hr" : "/yr";
  const locationLabel = job.isRemote
    ? "Remote"
    : [job.jobLocation.addressLocality, job.jobLocation.addressRegion].filter(Boolean).join(", ");

  const getEmploymentTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      FULL_TIME: "Full-time",
      PART_TIME: "Part-time",
      CONTRACTOR: "Contract",
      TEMPORARY: "Temporary",
      INTERN: "Internship",
    };
    return labels[type] || type;
  };

  const getTimeAgo = (dateString: string) => {
    const posted = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const metaDescription = `${job.title} at ${job.hiringOrganization.name}. ${job.isRemote ? "Remote position" : `Located in ${locationLabel}`}. ${formatSalary() ? `Salary: ${formatSalary()}${salaryUnitFull}.` : ""} Apply now on jobsite.buzz`;

  return (
    <div className="min-h-screen bg-background">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>{`${job.title} at ${job.hiringOrganization.name} | jobsite.buzz`}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={`${job.title} at ${job.hiringOrganization.name}`} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`https://jobsite.buzz/jobs/${job.id}`} />
      </Helmet>

      {/* Individual Job Posting Schema */}
      <JobPostingSchema job={job} />

      <Navbar />

      <main className="pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <Link 
              to="/" 
              className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Jobs
            </Link>
          </nav>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Job Header */}
              <div className="bg-card rounded-2xl border border-border/50 p-6 lg:p-8 shadow-soft">
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Company Logo */}
                  <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Building2 className="w-10 h-10 text-primary" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                        {job.title}
                      </h1>
                      {job.isRemote && (
                        <Badge variant="secondary" className="bg-green-500/10 text-green-600">
                          Remote
                        </Badge>
                      )}
                    </div>

                    <p className="text-lg text-muted-foreground font-medium mb-4">
                      {job.hiringOrganization.name}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {locationLabel}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4" />
                        {getEmploymentTypeLabel(job.employmentType)}
                      </span>
                      {formatSalary() && (
                        <span className="flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4" />
                          {formatSalary()}{salaryUnitFull}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        Posted {getTimeAgo(job.datePosted)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Job Description */}
              <div className="bg-card rounded-2xl border border-border/50 p-6 lg:p-8 shadow-soft">
                <h2 className="text-xl font-semibold mb-6">Job Description</h2>
                <div 
                  className="prose prose-gray dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: job.description }}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Apply Card */}
              <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-soft sticky top-24">
                <div className="space-y-4">
                  <a 
                    href={job.applyUrl || job.hiringOrganization.sameAs} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button className="w-full gradient-primary font-semibold" size="lg">
                      Apply Now
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </Button>
                  </a>
                  
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1">
                      <Bookmark className="mr-2 w-4 h-4" />
                      Save
                    </Button>
                    <ShareMenu
                      url={`/jobs/${job.id}`}
                      title={`${job.title} at ${job.hiringOrganization.name}`}
                      variant="outline"
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border space-y-4">
                  <h3 className="font-semibold">Job Overview</h3>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Posted</span>
                      <span className="font-medium">{getTimeAgo(job.datePosted)}</span>
                    </div>
                    {job.validThrough && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Apply Before</span>
                        <span className="font-medium">
                          {new Date(job.validThrough).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Job Type</span>
                      <span className="font-medium">{getEmploymentTypeLabel(job.employmentType)}</span>
                    </div>
                    {formatSalary() && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Salary</span>
                        <span className="font-medium">{formatSalary()}{salaryUnitShort}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-medium">
                        {job.isRemote ? "Remote" : job.jobLocation.addressLocality}
                      </span>
                    </div>
                  </div>

                  {dbJob?.qr_code && (
                    <div className="mt-6 pt-6 border-t border-border flex flex-col items-center gap-3">
                      <h3 className="font-semibold text-sm self-start text-foreground">Scan to Apply</h3>
                      <div className="p-3 bg-white rounded-2xl border border-white/10 shadow-2xl flex items-center justify-center">
                        <img src={dbJob.qr_code} alt="QR Code" className="w-40 h-40 object-contain" />
                      </div>
                      <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest">Scan using mobile camera</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Company Card */}
              <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-soft">
                <h3 className="font-semibold mb-4">About the Company</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{job.hiringOrganization.name}</p>
                    {job.hiringOrganization.sameAs && (
                      <a 
                        href={job.hiringOrganization.sameAs}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline"
                      >
                        Visit Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};


