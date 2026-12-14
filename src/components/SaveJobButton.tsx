import { Button } from "@/components/ui/button";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";
import { useUserRole } from "@/hooks/useUserRole";
import { useNavigate } from "react-router-dom";

interface SaveJobButtonProps {
    jobId: string;
    variant?: "default" | "outline" | "ghost" | "icon";
    className?: string;
}

export const SaveJobButton = ({ jobId, variant = "icon", className }: SaveJobButtonProps) => {
    const { isSaved, saveJob, unsaveJob } = useSavedJobs();
    const { role } = useUserRole();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const saved = isSaved(jobId);

    const handleToggle = async (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        if (!role) {
            toast.error("Please login to save jobs");
            navigate("/login");
            return;
        }

        setIsLoading(true);
        try {
            if (saved) {
                await unsaveJob(jobId);
                toast.success("Job removed from saved list");
            } else {
                await saveJob(jobId);
                toast.success("Job saved for later");
            }
        } catch (error) {
            toast.error("Failed to update saved jobs");
        } finally {
            setIsLoading(false);
        }
    };

    if (variant === "icon") {
        return (
            <Button
                size="icon"
                variant="ghost"
                className={cn("h-8 w-8 hover:bg-pink-50 hover:text-pink-600", saved && "text-pink-600", className)}
                onClick={handleToggle}
                disabled={isLoading}
            >
                <Heart className={cn("h-5 w-5", saved && "fill-current")} />
            </Button>
        );
    }

    return (
        <Button
            variant={variant}
            className={cn("gap-2", saved && "text-pink-600 border-pink-200 bg-pink-50 hover:bg-pink-100", className)}
            onClick={handleToggle}
            disabled={isLoading}
        >
            <Heart className={cn("h-4 w-4", saved && "fill-current")} />
            {saved ? "Saved" : "Save Job"}
        </Button>
    );
};
