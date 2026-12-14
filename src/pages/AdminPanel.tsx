import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminPanel() {
    const { user, isAdmin, loading } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [profiles, setProfiles] = useState<any[]>([]);
    const [jobs, setJobs] = useState<any[]>([]);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        if (!loading) {
            if (!user) {
                navigate("/login");
            } else if (!isAdmin) {
                navigate("/");
                toast({
                    title: "Access Denied",
                    description: "You do not have permission to view this page.",
                    variant: "destructive"
                });
            } else {
                fetchData();
            }
        }
    }, [user, isAdmin, loading, navigate, toast]);

    const fetchData = async () => {
        setFetching(true);
        try {
            const [profilesRes, jobsRes] = await Promise.all([
                supabase.from("profiles").select("*").order("created_at", { ascending: false }),
                supabase.from("jobs").select("*").order("created_at", { ascending: false })
            ]);

            if (profilesRes.data) setProfiles(profilesRes.data);
            if (jobsRes.data) setJobs(jobsRes.data);
        } catch (error: any) {
            console.error("Error fetching admin data:", error);
            toast({ title: "Error", description: error.message, variant: "destructive" });
        } finally {
            setFetching(false);
        }
    };

    const handleDeleteJob = async (jobId: string) => {
        if (!confirm("Are you sure you want to delete this job?")) return;
        try {
            const { error } = await supabase.from("jobs").delete().eq("id", jobId);
            if (error) throw error;
            setJobs(jobs.filter(j => j.id !== jobId));
            toast({ title: "Success", description: "Job deleted successfully." });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    const handleDeleteProfile = async (profileId: string) => {
        if (!confirm("Are you sure you want to delete this profile? Note: This does not delete the user auth account.")) return;
        try {
            const { error } = await supabase.from("profiles").delete().eq("id", profileId);
            if (error) throw error;
            setProfiles(profiles.filter(p => p.id !== profileId));
            toast({ title: "Success", description: "Profile deleted successfully." });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    if (loading || fetching) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    if (!isAdmin) return null; // Fallback before redirect

    return (
        <div className="min-h-screen bg-gray-950 flex flex-col font-sans">
            <Navbar />
            <div className="flex-1 max-w-7xl w-full mx-auto p-6 mt-20">
                <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>

                <Tabs defaultValue="users" className="w-full">
                    <TabsList className="mb-6 bg-gray-900 border border-gray-800">
                        <TabsTrigger value="users" className="data-[state=active]:bg-primary data-[state=active]:text-black">
                            Manage Users
                        </TabsTrigger>
                        <TabsTrigger value="jobs" className="data-[state=active]:bg-primary data-[state=active]:text-black">
                            Manage Jobs
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="users">
                        <Card className="bg-gray-900 border-gray-800">
                            <CardHeader>
                                <CardTitle className="text-white">Registered Profiles ({profiles.length})</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-gray-300">
                                        <thead className="bg-gray-800 text-gray-400">
                                            <tr>
                                                <th className="p-3">Email</th>
                                                <th className="p-3">Name</th>
                                                <th className="p-3">Role</th>
                                                <th className="p-3">Joined</th>
                                                <th className="p-3 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {profiles.map(profile => (
                                                <tr key={profile.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                                                    <td className="p-3">{profile.email}</td>
                                                    <td className="p-3">{profile.full_name || '-'}</td>
                                                    <td className="p-3">
                                                        <span className={`px-2 py-1 rounded text-xs ${profile.role === 'recruiter' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'}`}>
                                                            {profile.role}
                                                        </span>
                                                    </td>
                                                    <td className="p-3 text-sm">{new Date(profile.created_at).toLocaleDateString()}</td>
                                                    <td className="p-3 text-right">
                                                        <Button variant="ghost" size="icon" onClick={() => handleDeleteProfile(profile.id)} className="text-red-400 hover:text-red-300 hover:bg-red-400/10">
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {profiles.length === 0 && (
                                                <tr>
                                                    <td colSpan={5} className="p-4 text-center text-gray-500">No profiles found.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="jobs">
                        <Card className="bg-gray-900 border-gray-800">
                            <CardHeader>
                                <CardTitle className="text-white">Job Postings ({jobs.length})</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-gray-300">
                                        <thead className="bg-gray-800 text-gray-400">
                                            <tr>
                                                <th className="p-3">Title</th>
                                                <th className="p-3">Company</th>
                                                <th className="p-3">Location</th>
                                                <th className="p-3">Posted</th>
                                                <th className="p-3 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {jobs.map(job => (
                                                <tr key={job.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                                                    <td className="p-3 font-medium text-white">{job.title}</td>
                                                    <td className="p-3">{job.company_name}</td>
                                                    <td className="p-3">{job.address_locality}</td>
                                                    <td className="p-3 text-sm">{new Date(job.created_at).toLocaleDateString()}</td>
                                                    <td className="p-3 text-right space-x-2">
                                                        <Button variant="ghost" size="icon" onClick={() => navigate(`/jobs/${job.id}`)} className="text-primary hover:text-primary hover:bg-primary/10">
                                                            <Edit className="w-4 h-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" onClick={() => handleDeleteJob(job.id)} className="text-red-400 hover:text-red-300 hover:bg-red-400/10">
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {jobs.length === 0 && (
                                                <tr>
                                                    <td colSpan={5} className="p-4 text-center text-gray-500">No jobs found.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
            <Footer />
        </div>
    );
}
