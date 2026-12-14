import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";

export type JobFeed = Tables<"job_feeds">;

interface FeedFormData {
    name: string;
    feed_url: string;
    feed_type: "rss" | "json" | "xml";
}

export const useJobFeeds = () => {
    const [feeds, setFeeds] = useState<JobFeed[]>([]);
    const [loading, setLoading] = useState(true);
    const [syncing, setSyncing] = useState<string | null>(null);
    const { toast } = useToast();

    const fetchFeeds = useCallback(async () => {
        try {
            const { data, error } = await supabase
                .from("job_feeds")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;
            setFeeds(data || []);
        } catch (error) {
            console.error("Error fetching feeds:", error);
            toast({
                title: "Error",
                description: "Failed to load job feeds",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchFeeds();
    }, [fetchFeeds]);

    const addFeed = async (feedData: FeedFormData): Promise<{ success: boolean; error?: string }> => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            const { error } = await supabase
                .from("job_feeds")
                .insert({
                    ...feedData,
                    created_by: user.id,
                });

            if (error) throw error;

            toast({
                title: "Feed Added",
                description: "Job feed has been added successfully",
            });

            fetchFeeds();
            return { success: true };
        } catch (error) {
            console.error("Error adding feed:", error);
            const message = error instanceof Error ? error.message : "Failed to add feed";
            toast({
                title: "Error",
                description: message,
                variant: "destructive",
            });
            return { success: false, error: message };
        }
    };

    const deleteFeed = async (feedId: string): Promise<boolean> => {
        try {
            const { error } = await supabase
                .from("job_feeds")
                .delete()
                .eq("id", feedId);

            if (error) throw error;

            setFeeds(feeds.filter((f) => f.id !== feedId));
            toast({
                title: "Feed Deleted",
                description: "Job feed has been deleted",
            });
            return true;
        } catch (error) {
            console.error("Error deleting feed:", error);
            const message = error instanceof Error ? error.message : "Failed to delete feed";
            toast({
                title: "Error",
                description: message,
                variant: "destructive",
            });
            return false;
        }
    };

    const toggleFeedActive = async (feedId: string, isActive: boolean): Promise<boolean> => {
        try {
            const { error } = await supabase
                .from("job_feeds")
                .update({ is_active: isActive })
                .eq("id", feedId);

            if (error) throw error;

            setFeeds(feeds.map((f) =>
                f.id === feedId ? { ...f, is_active: isActive } : f
            ));
            return true;
        } catch (error) {
            console.error("Error updating feed:", error);
            const message = error instanceof Error ? error.message : "Failed to update feed";
            toast({
                title: "Error",
                description: message,
                variant: "destructive",
            });
            return false;
        }
    };

    const syncFeed = async (feedId: string): Promise<boolean> => {
        setSyncing(feedId);
        try {
            const { data, error } = await supabase.functions.invoke("fetch-job-feed", {
                body: { feed_id: feedId },
            });

            if (error) throw error;

            if (data.success) {
                toast({
                    title: "Sync Complete",
                    description: `Imported ${data.saved} jobs from ${data.feed_name}`,
                });
                fetchFeeds();
                return true;
            } else {
                throw new Error(data.error || "Sync failed");
            }
        } catch (error) {
            console.error("Error syncing feed:", error);
            const message = error instanceof Error ? error.message : "Failed to sync feed";
            toast({
                title: "Sync Failed",
                description: message,
                variant: "destructive",
            });
            return false;
        } finally {
            setSyncing(null);
        }
    };

    return {
        feeds,
        loading,
        syncing,
        addFeed,
        deleteFeed,
        toggleFeedActive,
        syncFeed,
        refetch: fetchFeeds,
    };
};
