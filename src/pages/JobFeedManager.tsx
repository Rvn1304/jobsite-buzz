import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
    Rss,
    Plus,
    Trash2,
    RefreshCw,
    ExternalLink,
    ArrowLeft,
    Briefcase,
    LogOut,
    Loader2,
    Globe,
    FileJson,
    FileCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { useJobFeeds } from "@/hooks/useJobFeeds";

export const JobFeedManager = () => {
    const navigate = useNavigate();
    const { user, profile, loading: authLoading, isRecruiter, signOut } = useAuth();
    const { feeds, loading, syncing, addFeed, deleteFeed, toggleFeedActive, syncFeed } = useJobFeeds();

    const [dialogOpen, setDialogOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        feed_url: "",
        feed_type: "rss" as "rss" | "json" | "xml",
    });
    const [submitting, setSubmitting] = useState(false);

    // Redirect if not authenticated
    if (!authLoading && !user) {
        navigate("/recruiter/auth");
        return null;
    }

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!isRecruiter) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
                    <p className="text-muted-foreground mb-6">
                        You need a recruiter account to access this page.
                    </p>
                    <Link to="/recruiter/auth">
                        <Button>Sign up as Recruiter</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        // Pass the formData directly; useJobFeeds expects FeedFormData which matches this structure
        const result = await addFeed(formData);
        if (result.success) {
            setDialogOpen(false);
            setFormData({ name: "", feed_url: "", feed_type: "rss" });
        }

        setSubmitting(false);
    };

    const handleSignOut = async () => {
        await signOut();
        navigate("/");
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case "json":
                return <FileJson className="w-4 h-4" />;
            case "xml":
                return <FileCode className="w-4 h-4" />;
            default:
                return <Rss className="w-4 h-4" />;
        }
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "Never";
        return new Date(dateString).toLocaleString();
    };

    // Example feeds for quick setup
    const exampleFeeds = [
        {
            name: "Remotive Jobs",
            url: "https://remotive.com/api/remote-jobs",
            type: "json" as const,
        },
        {
            name: "Indian Govt Jobs (All)",
            url: "https://www.indgovtjobs.in/feeds/posts/default?alt=rss",
            type: "rss" as const,
        },
        {
            name: "RemoteOK Jobs",
            url: "https://remoteok.com/remote-jobs.rss",
            type: "rss" as const,
        },
        {
            name: "We Work Remotely",
            url: "https://weworkremotely.com/remote-jobs.rss",
            type: "rss" as const,
        },
        {
            name: "GitHub Jobs (Archive)",
            url: "https://jobs.github.com/positions.json",
            type: "json" as const,
        },
    ];

    return (
        <div className="min-h-screen bg-muted/30">
            <Helmet>
                <title>Job Feeds Manager | jobsite.buzz</title>
                <meta
                    name="description"
                    content="Manage external job feeds to automatically import job listings"
                />
            </Helmet>

            {/* Header */}
            <header className="bg-card border-b border-border sticky top-0 z-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                                <Briefcase className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <span className="text-xl font-bold text-gradient">jobsite.buzz</span>
                        </Link>

                        <div className="flex items-center gap-4">
                            <span className="text-sm text-muted-foreground hidden sm:block">
                                {profile?.company_name || profile?.email}
                            </span>
                            <Button variant="outline" size="sm" onClick={handleSignOut}>
                                <LogOut className="w-4 h-4 mr-2" />
                                Sign Out
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Back Link */}
                <Link
                    to="/recruiter-dashboard"
                    className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
                >
                    <ArrowLeft className="mr-2 w-4 h-4" />
                    Back to Dashboard
                </Link>

                {/* Page Title */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                            <Globe className="w-8 h-8 text-primary" />
                            Job Feed Manager
                        </h1>
                        <p className="text-muted-foreground">
                            Import jobs automatically from RSS feeds, JSON APIs, and XML sources
                        </p>
                    </div>

                    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="gradient-primary">
                                <Plus className="w-4 h-4 mr-2" />
                                Add Feed
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-lg">
                            <DialogHeader>
                                <DialogTitle>Add Job Feed</DialogTitle>
                                <DialogDescription>
                                    Enter the URL of an RSS, JSON, or XML job feed to import listings
                                </DialogDescription>
                            </DialogHeader>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Feed Name</Label>
                                    <Input
                                        id="name"
                                        placeholder="e.g., RemoteOK Jobs"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="feed_url">Feed URL</Label>
                                    <Input
                                        id="feed_url"
                                        type="url"
                                        placeholder="https://example.com/jobs.rss"
                                        value={formData.feed_url}
                                        onChange={(e) =>
                                            setFormData({ ...formData, feed_url: e.target.value })
                                        }
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="feed_type">Feed Type</Label>
                                    <Select
                                        value={formData.feed_type}
                                        onValueChange={(value: "rss" | "json" | "xml") =>
                                            setFormData({ ...formData, feed_type: value })
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select feed type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="rss">RSS / Atom Feed</SelectItem>
                                            <SelectItem value="json">JSON API</SelectItem>
                                            <SelectItem value="xml">XML Feed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Example Feeds */}
                                <div className="space-y-2">
                                    <Label className="text-muted-foreground">Quick Add Examples</Label>
                                    <div className="flex flex-wrap gap-2">
                                        {exampleFeeds.map((feed) => (
                                            <Button
                                                key={feed.name}
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    setFormData({
                                                        name: feed.name,
                                                        feed_url: feed.url,
                                                        feed_type: feed.type,
                                                    })
                                                }
                                            >
                                                {feed.name}
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                <DialogFooter>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setDialogOpen(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button type="submit" disabled={submitting}>
                                        {submitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                                        Add Feed
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Feeds List */}
                <div className="bg-card rounded-2xl border border-border/50 p-6 lg:p-8 shadow-soft">
                    {loading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="w-8 h-8 animate-spin text-primary" />
                        </div>
                    ) : feeds.length === 0 ? (
                        <div className="text-center py-12">
                            <Rss className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No Job Feeds Yet</h3>
                            <p className="text-muted-foreground mb-4">
                                Add your first job feed to start importing listings automatically
                            </p>
                            <Button onClick={() => setDialogOpen(true)}>
                                <Plus className="w-4 h-4 mr-2" />
                                Add Your First Feed
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {feeds.map((feed) => (
                                <div
                                    key={feed.id}
                                    className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                            {getTypeIcon(feed.feed_type)}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-semibold">{feed.name}</h3>
                                                <Badge variant="secondary" className="text-xs">
                                                    {feed.feed_type.toUpperCase()}
                                                </Badge>
                                                {!feed.is_active && (
                                                    <Badge variant="outline" className="text-xs text-muted-foreground">
                                                        Paused
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground truncate max-w-md">
                                                {feed.feed_url}
                                            </p>
                                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                                <span>
                                                    Last synced: {formatDate(feed.last_fetched_at)}
                                                </span>
                                                <span>Jobs: {feed.jobs_count || 0}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-2">
                                            <Switch
                                                checked={feed.is_active ?? true}
                                                onCheckedChange={(checked) =>
                                                    toggleFeedActive(feed.id, checked)
                                                }
                                            />
                                            <span className="text-sm text-muted-foreground">Active</span>
                                        </div>

                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => syncFeed(feed.id)}
                                            disabled={syncing === feed.id}
                                        >
                                            {syncing === feed.id ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <RefreshCw className="w-4 h-4" />
                                            )}
                                            <span className="ml-2 hidden sm:inline">Sync Now</span>
                                        </Button>

                                        <a
                                            href={feed.feed_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Button variant="ghost" size="sm">
                                                <ExternalLink className="w-4 h-4" />
                                            </Button>
                                        </a>

                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                            onClick={() => deleteFeed(feed.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info Section */}
                <div className="mt-8 p-6 rounded-xl bg-primary/5 border border-primary/20">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <Rss className="w-5 h-5 text-primary" />
                        Supported Feed Sources
                    </h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• <strong>RSS/Atom</strong>: Standard job board feeds (RemoteOK, We Work Remotely, etc.)</li>
                        <li>• <strong>JSON</strong>: REST API endpoints that return job listings</li>
                        <li>• <strong>XML</strong>: Indeed, Adzuna, and similar job aggregator feeds</li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-primary/10">
                        <p className="text-sm font-medium text-primary mb-2">Want to reach millions of remote candidates?</p>
                        <a 
                            href="https://remotive.com/join?via=jobsitebuzz" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline flex items-center gap-2 mb-3"
                        >
                            Join Remotive Partner Program
                            <ExternalLink className="w-3 h-3" />
                        </a>
                        <p className="text-sm font-medium text-primary mb-2">Check referral bonuses?</p>
                        <a 
                            href="https://www.refer.me/job-board" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline flex items-center gap-2"
                        >
                            Referral Bonus Leaderboard
                            <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">
                        Note: Google Jobs and Indeed require partnership agreements for direct API access.
                        You can still add RSS feeds from public job boards.
                    </p>
                </div>
            </main>
        </div>
    );
};

