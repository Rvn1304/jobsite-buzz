import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { JobList } from "@/components/JobList";

export const JobSearch = () => {
    const { role, location } = useParams<{ role?: string; location?: string }>();
    
    // Construct search term from URL params
    const initialSearch = [role, location].filter(Boolean).join(" ");

    const metaTitle = location && role
        ? `${role
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')} Jobs in ${location
                .split('-')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ')} | jobsite.buzz`
        : role
            ? `${role
                .split('-')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ')} Jobs | jobsite.buzz`
            : "Search Jobs | jobsite.buzz";

    const metaDescription = location && role
        ? `Find the best ${role.replace(/-/g, ' ')} jobs in ${location.replace(/-/g, ' ')}. Apply now on jobsite.buzz and advance your career.`
        : "Browse thousands of job opportunities across top companies on jobsite.buzz.";

    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col">
            <Helmet>
                <title>{metaTitle}</title>
                <meta name="description" content={metaDescription} />
                <link rel="canonical" href={`https://jobsite.buzz/jobs/${role || ''}${location ? `/${location}` : ''}`} />
            </Helmet>

            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12 mt-20">
                <JobList 
                    title={role ? `${role.replace(/-/g, ' ')} Jobs` : "All Premium Jobs"} 
                    initialSearch={initialSearch}
                />
            </main>

            <Footer />
        </div>
    );
};

