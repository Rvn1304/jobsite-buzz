import React, { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface RecruiterFormProps {
    userId: string;
    email: string; // Pre-fill if available
    onComplete: () => void;
}

const RecruiterForm: React.FC<RecruiterFormProps> = ({ userId, email, onComplete }) => {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        full_name: '',
        company_name: '',
        company_website: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from('profiles_recruiter')
                .insert({
                    id: userId,
                    full_name: formData.full_name,
                    company_name: formData.company_name,
                    company_website: formData.company_website,
                    is_verified: false // Default to unverified
                });

            if (error) throw error;

            toast({
                title: "Profile Created!",
                description: "Welcome to jobsite.buzz Recruiter Dashboard.",
            });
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

    return (
        <Card className="w-full max-w-lg mx-auto border-slate-200/60 bg-white/90 backdrop-blur-sm shadow-xl">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">Setup Recruiter Profile</CardTitle>
                <CardDescription>Tell us about your company to start posting jobs.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="full_name">Full Name</Label>
                        <Input
                            id="full_name"
                            placeholder="John Doe"
                            value={formData.full_name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="company_name">Company Name</Label>
                        <Input
                            id="company_name"
                            placeholder="Acme Corp"
                            value={formData.company_name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="company_website">Company Website</Label>
                        <Input
                            id="company_website"
                            placeholder="https://acme.com"
                            value={formData.company_website}
                            onChange={handleChange}
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 mt-4"
                        disabled={loading}
                    >
                        {loading ? "Creating Profile..." : "Complete Setup"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};

export default RecruiterForm;
