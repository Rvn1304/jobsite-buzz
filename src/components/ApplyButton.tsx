import { Button } from "@/components/ui/button";
import { useApplications } from "@/hooks/useApplications";
import { useUserRole } from "@/hooks/useUserRole";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface ApplyButtonProps {
    jobId: string;
    applyUrl?: string | null;
    className?: string;
    size?: "default" | "sm" | "lg" | "icon";
}

export const ApplyButton = ({ jobId, applyUrl, className, size = "default" }: ApplyButtonProps) => {
    const { hasApplied, applyToJob } = useApplications();
    const { role } = useUserRole();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const applied = hasApplied(jobId);

    const handleApply = async (e: React.MouseEvent) => {
        e.stopPropagation();

        if (!role) {
            toast.error("Please login to apply");
            navigate("/login");
            return;
        }

        if (role === 'recruiter') {
            toast.error("Recruiters cannot apply to jobs");
            return;
        }

        // If external URL exists, redirect there (but perform tracking if needed)
        if (applyUrl) {
            window.open(applyUrl, '_blank');
            // Optional: Track click as "application" in our DB even for external links
            return;
        }

        // Internal Application Flow
        setIsLoading(true);
        try {
            const result = await applyToJob(jobId);
            if (result.success) {
                toast.success("Application submitted successfully!");
            } else {
                toast.error(result.error || "Failed to submit application");
            }
        } catch (error) {
            toast.error("An unexpected error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    if (applied) {
        return (
            <Button variant="secondary" className="gap-2 text-green-700 bg-green-50 hover:bg-green-100" disabled>
                <CheckCircle2 className="h-4 w-4" />
                Applied
            </Button>
        );
    }

    return (
        <Button onClick={handleApply} disabled={isLoading} size={size} className={className}>
            Apply Now
            {applyUrl && <ArrowRight className="ml-2 h-4 w-4" />}
        </Button>
    );
};
