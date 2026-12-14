import React, { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2 } from "lucide-react";

interface CandidateFormProps {
    userId: string;
    email: string;
    onComplete: () => void;
}

const steps = [
    { id: 1, title: "Basic Info" },
    { id: 2, title: "Your Story" },
    { id: 3, title: "Education" },
    { id: 4, title: "Projects" }
];

const CandidateForm: React.FC<CandidateFormProps> = ({ userId, email, onComplete }) => {
    const { toast } = useToast();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);

    // Form State
    const [basicInfo, setBasicInfo] = useState({
        full_name: '',
        mobile: '',
        linkedin_url: '',
        resume_url: '' // For now text URL, later file upload
    });

    const [story, setStory] = useState({
        bio: '',
        skills: '' // Comma separated string for input
    });

    // Dynamic Lists
    const [education, setEducation] = useState([{ degree: '', school: '', year: '' }]);
    const [projects, setProjects] = useState([{ title: '', description: '', link: '' }]);
    const [certificates, setCertificates] = useState([{ name: '', issuer: '', year: '' }]);

    // Handlers
    const handleBasicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBasicInfo({ ...basicInfo, [e.target.id]: e.target.value });
    };

    const handleStoryChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        setStory({ ...story, [e.target.id]: e.target.value });
    };

    // List Handlers (Education)
    const addEducation = () => setEducation([...education, { degree: '', school: '', year: '' }]);
    const removeEducation = (index: number) => setEducation(education.filter((_, i) => i !== index));
    const updateEducation = (index: number, field: string, value: string) => {
        const newEdu = [...education];
        newEdu[index] = { ...newEdu[index], [field]: value };
        setEducation(newEdu);
    };

    // List Handlers (Certificates)
    const addCertificate = () => setCertificates([...certificates, { name: '', issuer: '', year: '' }]);
    const removeCertificate = (index: number) => setCertificates(certificates.filter((_, i) => i !== index));
    const updateCertificate = (index: number, field: string, value: string) => {
        const newCert = [...certificates];
        newCert[index] = { ...newCert[index], [field]: value };
        setCertificates(newCert);
    };

    // List Handlers (Projects)
    const addProject = () => setProjects([...projects, { title: '', description: '', link: '' }]);
    const removeProject = (index: number) => setProjects(projects.filter((_, i) => i !== index));
    const updateProject = (index: number, field: string, value: string) => {
        const newProj = [...projects];
        newProj[index] = { ...newProj[index], [field]: value };
        setProjects(newProj);
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            // Process Skills
            const skillsArray = story.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);

            const { error } = await supabase
                .from('profiles_candidate')
                .insert({
                    id: userId,
                    email: email, // Save email for profile reference
                    full_name: basicInfo.full_name,
                    mobile: basicInfo.mobile,
                    linkedin_url: basicInfo.linkedin_url,
                    resume_url: basicInfo.resume_url,
                    bio: story.bio,
                    skills: skillsArray,
                    education_details: education, // JSONB
                    projects: projects, // JSONB
                });

            if (error) throw error;

            toast({ title: "Profile Created!", description: "Your candidate profile is live." });
            onComplete();

        } catch (error: any) {
            console.error('Error creating profile:', error);
            toast({
                variant: "destructive",
                title: "Error",
                description: error.message || "Failed to create profile.",
            });
        } finally {
            setLoading(false);
        }
    };

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    return (
        <Card className="w-full max-w-2xl mx-auto border-slate-200/60 bg-white/90 backdrop-blur-sm shadow-xl">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">Build Your Resume Profile</CardTitle>
                <CardDescription>Step {currentStep} of {steps.length}: {steps[currentStep - 1].title}</CardDescription>
                {/* Progress Bar */}
                <div className="w-full bg-slate-100 h-2 rounded-full mt-2">
                    <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(currentStep / steps.length) * 100}%` }}
                    />
                </div>
            </CardHeader>
            <CardContent className="space-y-6 pt-4">

                {/* Step 1: Basic Info */}
                {currentStep === 1 && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="full_name">Full Name</Label>
                                <Input id="full_name" value={basicInfo.full_name} onChange={handleBasicChange} placeholder="Jane Doe" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="mobile">Mobile Number</Label>
                                <Input id="mobile" value={basicInfo.mobile} onChange={handleBasicChange} placeholder="+1 234 567 890" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="linkedin_url">LinkedIn URL</Label>
                            <Input id="linkedin_url" value={basicInfo.linkedin_url} onChange={handleBasicChange} placeholder="https://linkedin.com/in/..." />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="resume_url">Resume Link (Google Drive / DropBox)</Label>
                            <Input id="resume_url" value={basicInfo.resume_url} onChange={handleBasicChange} placeholder="https://..." />
                        </div>
                    </div>
                )}

                {/* Step 2: Story & Skills */}
                {currentStep === 2 && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="space-y-2">
                            <Label htmlFor="bio">Professional Bio</Label>
                            <Textarea
                                id="bio"
                                value={story.bio}
                                onChange={handleStoryChange}
                                placeholder="I am a passionate software engineer with 5 years of experience..."
                                className="min-h-[120px]"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="skills">Skills (Comma separated)</Label>
                            <Input
                                id="skills"
                                value={story.skills}
                                onChange={handleStoryChange}
                                placeholder="React, Python, Project Management, SEO"
                            />
                        </div>
                    </div>
                )}

                {/* Step 3: Education */}
                {currentStep === 3 && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                        {education.map((edu, index) => (
                            <div key={index} className="p-4 border rounded-lg bg-slate-50 space-y-3 relative">
                                <div className="absolute top-2 right-2">
                                    {education.length > 1 && (
                                        <button onClick={() => removeEducation(index)} className="text-red-500 hover:text-red-700">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <Label className="text-xs">Degree/Certificate</Label>
                                        <Input
                                            value={edu.degree}
                                            onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                                            placeholder="B.Tech Computer Science"
                                            className="h-9"
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs">Year</Label>
                                        <Input
                                            value={edu.year}
                                            onChange={(e) => updateEducation(index, 'year', e.target.value)}
                                            placeholder="2020 - 2024"
                                            className="h-9"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label className="text-xs">University / School</Label>
                                    <Input
                                        value={edu.school}
                                        onChange={(e) => updateEducation(index, 'school', e.target.value)}
                                        placeholder="University of Technology"
                                        className="h-9"
                                    />
                                </div>
                            </div>
                        ))}
                        <Button type="button" variant="outline" size="sm" onClick={addEducation} className="w-full">
                            <Plus className="w-4 h-4 mr-2" /> Add Education
                        </Button>
                    </div>
                )}

                {/* Step 4: Certificates */}
                {currentStep === 4 && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                        {certificates.map((cert, index) => (
                            <div key={index} className="p-4 border rounded-lg bg-slate-50 space-y-3 relative">
                                <div className="absolute top-2 right-2">
                                    {certificates.length > 1 && (
                                        <button onClick={() => removeCertificate(index)} className="text-red-500 hover:text-red-700">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <Label className="text-xs">Certificate Name</Label>
                                        <Input
                                            value={cert.name}
                                            onChange={(e) => updateCertificate(index, 'name', e.target.value)}
                                            placeholder="AWS Certified Solutions Architect"
                                            className="h-9"
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs">Year</Label>
                                        <Input
                                            value={cert.year}
                                            onChange={(e) => updateCertificate(index, 'year', e.target.value)}
                                            placeholder="2023"
                                            className="h-9"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label className="text-xs">Issuing Organization</Label>
                                    <Input
                                        value={cert.issuer}
                                        onChange={(e) => updateCertificate(index, 'issuer', e.target.value)}
                                        placeholder="Amazon Web Services"
                                        className="h-9"
                                    />
                                </div>
                            </div>
                        ))}
                        <Button type="button" variant="outline" size="sm" onClick={addCertificate} className="w-full">
                            <Plus className="w-4 h-4 mr-2" /> Add Certificate
                        </Button>
                    </div>
                )}

                {/* Step 5: Projects */}
                {currentStep === 5 && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                        {projects.map((proj, index) => (
                            <div key={index} className="p-4 border rounded-lg bg-slate-50 space-y-3 relative">
                                <div className="absolute top-2 right-2">
                                    {projects.length > 1 && (
                                        <button onClick={() => removeProject(index)} className="text-red-500 hover:text-red-700">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                                <div>
                                    <Label className="text-xs">Project Title</Label>
                                    <Input
                                        value={proj.title}
                                        onChange={(e) => updateProject(index, 'title', e.target.value)}
                                        placeholder="E-commerce Website"
                                        className="h-9"
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs">Description</Label>
                                    <Textarea
                                        value={proj.description}
                                        onChange={(e) => updateProject(index, 'description', e.target.value)}
                                        placeholder="Built with React and Node.js..."
                                        className="h-20"
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs">Project Link</Label>
                                    <Input
                                        value={proj.link}
                                        onChange={(e) => updateProject(index, 'link', e.target.value)}
                                        placeholder="https://github.com/..."
                                        className="h-9"
                                    />
                                </div>
                            </div>
                        ))}
                        <Button type="button" variant="outline" size="sm" onClick={addProject} className="w-full">
                            <Plus className="w-4 h-4 mr-2" /> Add Project
                        </Button>
                    </div>
                )}

            </CardContent>
            <CardFooter className="flex justify-between border-t border-slate-100 pt-4">
                <Button
                    variant="ghost"
                    onClick={prevStep}
                    disabled={currentStep === 1 || loading}
                >
                    Back
                </Button>

                {currentStep < steps.length ? (
                    <Button onClick={nextStep}>Next</Button>
                ) : (
                    <Button onClick={handleSubmit} disabled={loading} className="bg-primary">
                        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Complete Profile"}
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
};

export default CandidateForm;
