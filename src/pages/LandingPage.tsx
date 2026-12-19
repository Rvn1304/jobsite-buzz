import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedCompanies from "@/components/TrustedCompanies";
import JobCategories from "@/components/JobCategories";
import HowItWorks from "@/components/HowItWorks";
import { FeaturesDashboard } from "@/components/FeaturesDashboard";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FeaturedJobs from "@/components/FeaturedJobs";
import ServicesSection from "@/components/ServicesSection";
import BackToTop from "@/components/BackToTop";
import { 
  WebsiteSchema, 
  OrganizationSchema, 
  MultipleJobPostingsSchema 
} from "@/lib/seo/JobPostingSchema";
import { sampleJobs } from "@/data/sampleJobs";

import { RecruiterLanding } from "./RecruiterLanding";
import Background3D from "@/components/Background3D";
import { useNavigate } from "react-router-dom";

interface IndexProps {
  showRecruiterVariant?: boolean;
}

export const LandingPage = ({ showRecruiterVariant = false }: IndexProps) => {
  const navigate = useNavigate();

  if (showRecruiterVariant) {
    return (
      <div className="min-h-screen bg-[#020617]">
        <Navbar />
        <Background3D />
        <RecruiterLanding />
        <Footer />
        <BackToTop />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent relative">
      <Background3D />
      {/* Google Job Posting Structured Data */}
      <WebsiteSchema />
      <OrganizationSchema />
      <MultipleJobPostingsSchema jobs={sampleJobs} />
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <FeaturedJobs />
        <ServicesSection />
        <TrustedCompanies />
        <JobCategories />
        <HowItWorks />
        <FeaturesDashboard />
        <CTASection />
        <Footer />
        <BackToTop />
      </div>
    </div>
  );
};

