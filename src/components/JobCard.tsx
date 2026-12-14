import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, Building2, ExternalLink, ShieldCheck, Zap, Share2, Pencil } from 'lucide-react';
import { format } from 'date-fns';
import { ShareMenu } from './ShareMenu';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { Job } from '@/services/jobService';



interface JobCardProps {
    job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
    const navigate = useNavigate();
    const { user, isRecruiter } = useAuth();

    // Helper to safely format date
    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        try {
            return format(new Date(dateString), 'MMM d');
        } catch (e) {
            return dateString; // Return as is if not parseable
        }
    };

    const handleApply = (e: React.MouseEvent) => {
        e.stopPropagation();
        window.open(job.link || '#', '_blank');
    };

        const jobTitle = job.title || 'Job';
        const jobCompany = job.company || 'Company';

        return (
            <Card className="job-card h-full flex flex-col group relative overflow-hidden transition-all duration-500 hover:shadow-2xl border-white/10 bg-slate-900/40 backdrop-blur-xl">
            {/* Premium Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {isRecruiter && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/recruiter-dashboard/edit/${job.id}`);
                    }}
                    className="absolute top-4 right-4 z-20 p-2 bg-slate-800/80 hover:bg-slate-700 rounded-full text-slate-300 hover:text-white transition-colors border border-white/10"
                    title="Edit Job"
                >
                    <Pencil className="w-4 h-4" />
                </button>
            )}
            
            <CardHeader className="relative z-10 pt-8 pb-4">
                <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center border border-blue-500/30 shrink-0 group-hover:scale-110 transition-transform duration-500">
                        {job.logo ? (
                            <img src={job.logo} alt={job.company} className="w-full h-full object-contain p-2" />
                        ) : (
                            <Building2 className="w-6 h-6 text-blue-400" />
                        )}
                    </div>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                            {job.title || 'Untitled Job'}
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-1">
                            {job.company || 'Unknown Company'} <span className="mx-2 text-slate-600">|</span> {job.location || 'Remote'}
                        </p>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="relative z-10 flex-grow px-8 pb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="bg-white/5 border-white/10 text-slate-300">
                        {job.type || 'Full-time'}
                    </Badge>
                    {job.salary && (
                        <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/20 text-emerald-400">
                            {job.salary}
                        </Badge>
                    )}
                </div>
                <div 
                    className="text-sm text-slate-400 line-clamp-2 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: job.description || '' }}
                />
            </CardContent>

            <CardFooter className="relative z-10 p-8 pt-0 flex flex-col gap-6">
                <div className="job-card-actions w-full">
                    <div className="job-actions flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                        <Button 
                            onClick={handleApply}
                            className="apply-btn flex-1 h-14 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98] w-full sm:w-auto"
                        >
                            Apply Now
                        </Button>

                        <div className="job-share-actions flex items-center justify-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl">
                            <ShareMenu
                                url={`/jobs/${job.id}`}
                                title={`${jobTitle} at ${jobCompany}`}
                                variant="ghost"
                                iconOnly
                            />
                        </div>
                    </div>
                </div>
            </CardFooter>
        </Card>
    );
};

export default JobCard;
