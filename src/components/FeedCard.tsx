import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { JobFeed, useJobFeeds } from "@/hooks/useJobFeeds";
import { RefreshCw, Trash2, ExternalLink, Rss } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

export const FeedCard = ({ feed }: { feed: JobFeed }) => {
    const { toggleFeedActive, deleteFeed, syncFeed } = useJobFeeds();
    const [isSyncing, setIsSyncing] = useState(false);

    const handleSync = async () => {
        setIsSyncing(true);
        const success = await syncFeed(feed.id);
        setIsSyncing(false);

        if (success) {
            toast.success(`Sync initiated successfully!`);
        } else {
            toast.error(`Sync failed.`);
        }
    };

    return (
        <Card className="flex flex-col h-full bg-white/70 backdrop-blur-md border-slate-200/60 shadow-sm transition-all hover:shadow-md">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div className="space-y-1">
                        <CardTitle className="text-base font-semibold flex items-center gap-2">
                            {feed.name}
                            <Badge variant="outline" className="text-xs font-normal bg-blue-50 text-blue-700 border-blue-200">
                                {feed.feed_type.toUpperCase()}
                            </Badge>
                        </CardTitle>
                        <CardDescription className="text-xs line-clamp-1 break-all">
                            {feed.feed_url}
                        </CardDescription>
                    </div>
                    <Switch
                        checked={feed.is_active}
                        onCheckedChange={(checked) => toggleFeedActive(feed.id, !checked)}
                    />
                </div>
            </CardHeader>
            <CardContent className="flex-1 py-2">
                <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                    <div className="flex flex-col bg-slate-50 p-2 rounded-md">
                        <span className="text-[10px] uppercase text-slate-400 font-medium tracking-wider">Jobs Imported</span>
                        <span className="text-lg font-bold text-slate-700">{feed.jobs_count}</span>
                    </div>
                    <div className="flex flex-col bg-slate-50 p-2 rounded-md">
                        <span className="text-[10px] uppercase text-slate-400 font-medium tracking-wider">Last Sync</span>
                        <span className="text-xs font-medium text-slate-700 mt-1">
                            {feed.last_fetched_at
                                ? formatDistanceToNow(new Date(feed.last_fetched_at), { addSuffix: true })
                                : 'Never'}
                        </span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="pt-3 border-t bg-slate-50/30 gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 h-8 text-xs"
                    onClick={handleSync}
                    disabled={isSyncing}
                >
                    <RefreshCw className={`mr-2 h-3 w-3 ${isSyncing ? 'animate-spin' : ''}`} />
                    {isSyncing ? 'Syncing...' : 'Sync Now'}
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-red-500 hover:bg-red-50"
                    onClick={() => {
                        if (confirm('Are you sure you want to delete this feed? All associated jobs will be removed.')) {
                            deleteFeed(feed.id);
                        }
                    }}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
};
