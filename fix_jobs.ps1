$base = "."
Write-Host "Fixing Job Posting and Editing..." -ForegroundColor Cyan

# ============ 1. POST JOB PAGE ============
$postjob = @'
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Briefcase, MapPin, Link as LinkIcon, Building2,
  Loader2, ChevronRight, ArrowLeft, Sparkles,
  CheckCircle2, Upload, ToggleLeft, ToggleRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const JOB_TYPES = [
  { value: "FULL_TIME", label: "Full Time" },
  { value: "PART_TIME", label: "Part Time" },
  { value: "CONTRACTOR", label: "Contract" },
  { value: "TEMPORARY", label: "Temporary" },
  { value: "INTERN", label: "Internship" },
];

export const PostJob = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [posted, setPosted] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const imgRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    employment_type: "FULL_TIME",
    company_name: (profile as any)?.company_name || "",
    address_locality: "",
    address_country: "IN",
    is_remote: false,
    apply_url: "",
    company_logo: "",
    salary_min: "",
    salary_max: "",
    salary_currency: "INR",
  });

  const set = (field: string, value: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast.error("Max 2MB"); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      const b64 = ev.target?.result as string;
      setImagePreview(b64);
      set("company_logo", b64);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error("Please login first"); return; }
    if (!form.title || !form.description || !form.company_name || !form.address_locality) {
      toast.error("Please fill all required fields");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.from("jobs").insert({
        title: form.title.trim(),
        description: form.description.trim(),
        employment_type: form.employment_type as any,
        company_name: form.company_name.trim(),
        address_locality: form.address_locality.trim(),
        address_country: form.address_country,
        is_remote: form.is_remote,
        apply_url: form.apply_url || null,
        company_logo: form.company_logo || null,
        salary_min: form.salary_min ? parseInt(form.salary_min) : null,
        salary_max: form.salary_max ? parseInt(form.salary_max) : null,
        salary_currency: form.salary_currency,
        created_by: user.id,
      });
      if (error) throw error;

      // Telegram notification
      try {
        const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
        const channel = import.meta.env.VITE_TELEGRAM_CHANNEL_ID;
        if (token && channel) {
          await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: channel,
              text: `New Job on Jobsite.buzz!\n\n${form.title}\n${form.company_name}\n${form.is_remote ? "Remote" : form.address_locality}\n\nhttps://jobsite-19b89.web.app/jobs`,
            }),
          });
        }
      } catch (_) {}

      setPosted(true);
      toast.success("Job posted successfully!");
      setTimeout(() => navigate("/recruiter-dashboard"), 2000);
    } catch (err: any) {
      toast.error(err.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  const cls = {
    input: "h-12 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-[#00A884]/40",
    textarea: "bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-[#00A884]/40 resize-none",
    label: "text-[10px] font-black uppercase tracking-widest text-slate-500",
    card: "bg-white/[0.03] border border-white/5 rounded-[24px] p-6 space-y-4",
  };

  if (posted) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}
        className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
        <CheckCircle2 className="w-12 h-12 text-emerald-400" />
      </motion.div>
      <h2 className="text-3xl font-black text-white">Job Posted!</h2>
      <p className="text-slate-400">Redirecting to dashboard...</p>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto pb-20 space-y-5">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate("/recruiter-dashboard")}
          className="text-slate-400 hover:text-white hover:bg-white/5 rounded-xl p-2">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-black text-white">Post a New Job</h1>
            <Badge className="bg-[#00A884]/10 text-[#00A884] border-[#00A884]/20 text-[9px] font-black uppercase">
              <Sparkles className="w-2.5 h-2.5 mr-1" />Live Immediately
            </Badge>
          </div>
          <p className="text-slate-500 text-sm">* Required fields</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Job Details */}
        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#00A884]/10 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-[#00A884]" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">Job Details</h2>
          </div>

          <div className="space-y-2">
            <Label className={cls.label}>Job Title *</Label>
            <Input value={form.title} onChange={e => set("title", e.target.value)}
              placeholder="e.g. Senior React Developer" required className={cls.input} />
          </div>

          <div className="space-y-2">
            <Label className={cls.label}>Job Description *</Label>
            <Textarea value={form.description} onChange={e => set("description", e.target.value)}
              placeholder="Responsibilities, requirements, benefits, why join us..." required rows={6}
              className={cls.textarea} />
          </div>

          <div className="space-y-2">
            <Label className={cls.label}>Job Type *</Label>
            <div className="flex flex-wrap gap-2">
              {JOB_TYPES.map(t => (
                <button key={t.value} type="button" onClick={() => set("employment_type", t.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${
                    form.employment_type === t.value
                      ? "bg-[#00A884] text-white border-[#00A884]"
                      : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                  }`}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Company */}
        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Building2 className="w-4 h-4 text-blue-400" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">Company</h2>
          </div>

          <div className="space-y-2">
            <Label className={cls.label}>Company Name *</Label>
            <Input value={form.company_name} onChange={e => set("company_name", e.target.value)}
              placeholder="Acme Corp" required className={cls.input} />
          </div>

          <div className="space-y-2">
            <Label className={cls.label}>Company Logo <span className="text-slate-600 normal-case font-normal">(optional)</span></Label>
            <div className="flex gap-2">
              <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
              <Button type="button" variant="outline" onClick={() => imgRef.current?.click()}
                className="h-12 px-4 border-white/10 bg-white/5 text-slate-400 hover:text-white rounded-2xl gap-2 shrink-0">
                <Upload className="w-4 h-4" /> Upload
              </Button>
              <Input value={form.company_logo} onChange={e => set("company_logo", e.target.value)}
                placeholder="or paste logo URL" className={cls.input} />
            </div>
            {imagePreview && (
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/10">
                <img src={imagePreview} alt="Logo" className="w-12 h-12 rounded-xl object-contain bg-white p-1" />
                <span className="text-slate-400 text-xs">Logo preview ✓</span>
              </div>
            )}
          </div>
        </div>

        {/* Location */}
        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-purple-400" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">Location</h2>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
            <div>
              <p className="text-white font-black text-sm">Remote Position</p>
              <p className="text-slate-500 text-xs">Can work from anywhere</p>
            </div>
            <button type="button" onClick={() => set("is_remote", !form.is_remote)}>
              {form.is_remote
                ? <ToggleRight className="w-10 h-10 text-[#00A884]" />
                : <ToggleLeft className="w-10 h-10 text-slate-600" />}
            </button>
          </div>

          <div className="space-y-2">
            <Label className={cls.label}>City / Location *</Label>
            <Input value={form.address_locality} onChange={e => set("address_locality", e.target.value)}
              placeholder="Bangalore" required className={cls.input} />
          </div>
        </div>

        {/* Salary */}
        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-yellow-500/10 rounded-lg flex items-center justify-center">
              <span className="text-yellow-400 text-sm font-black">₹</span>
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">
              Salary <span className="text-slate-600 normal-case font-normal text-xs">(optional)</span>
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label className={cls.label}>Currency</Label>
              <select value={form.salary_currency} onChange={e => set("salary_currency", e.target.value)}
                className="w-full h-12 bg-white/5 border border-white/10 rounded-2xl text-white px-3 text-sm font-bold focus:outline-none focus:border-[#00A884]/40">
                <option value="INR" className="bg-[#020617]">INR ₹</option>
                <option value="USD" className="bg-[#020617]">USD $</option>
                <option value="GBP" className="bg-[#020617]">GBP £</option>
                <option value="EUR" className="bg-[#020617]">EUR €</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label className={cls.label}>Min / yr</Label>
              <Input value={form.salary_min} onChange={e => set("salary_min", e.target.value)}
                placeholder="600000" type="number" className={cls.input} />
            </div>
            <div className="space-y-2">
              <Label className={cls.label}>Max / yr</Label>
              <Input value={form.salary_max} onChange={e => set("salary_max", e.target.value)}
                placeholder="1200000" type="number" className={cls.input} />
            </div>
          </div>
        </div>

        {/* Apply Link */}
        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-pink-500/10 rounded-lg flex items-center justify-center">
              <LinkIcon className="w-4 h-4 text-pink-400" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">
              Apply Link <span className="text-slate-600 normal-case font-normal text-xs">(optional)</span>
            </h2>
          </div>
          <Input value={form.apply_url} onChange={e => set("apply_url", e.target.value)}
            placeholder="https://yourcompany.com/careers/apply" type="url" className={cls.input} />
          <p className="text-slate-600 text-xs">Leave blank to let candidates apply on jobsite.buzz</p>
        </div>

        <Button type="submit" disabled={loading}
          className="w-full h-16 bg-[#00A884] hover:bg-[#00C298] text-white font-black text-lg rounded-[20px] shadow-2xl border-none transition-all hover:scale-[1.01]">
          {loading
            ? <Loader2 className="w-6 h-6 animate-spin" />
            : <span className="flex items-center gap-3">Post Job Now <ChevronRight className="w-5 h-5" /></span>}
        </Button>
        <p className="text-center text-slate-500 text-xs">Job goes live immediately on jobsite.buzz</p>
      </form>
    </div>
  );
};
'@
[System.IO.File]::WriteAllText("$base\src\pages\PostJob.tsx", $postjob, [System.Text.UTF8Encoding]::new($false))
Write-Host "PostJob.tsx done" -ForegroundColor Green

# ============ 2. EDIT JOB PAGE ============
$editjob = @'
import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Briefcase, MapPin, Link as LinkIcon, Building2,
  Loader2, ChevronRight, ArrowLeft, CheckCircle2,
  Upload, ToggleLeft, ToggleRight, Trash2
} from "lucide-react";
import { motion } from "framer-motion";

const JOB_TYPES = [
  { value: "FULL_TIME", label: "Full Time" },
  { value: "PART_TIME", label: "Part Time" },
  { value: "CONTRACTOR", label: "Contract" },
  { value: "TEMPORARY", label: "Temporary" },
  { value: "INTERN", label: "Internship" },
];

export const EditJob = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [saved, setSaved] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const imgRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: "", description: "", employment_type: "FULL_TIME",
    company_name: "", address_locality: "", address_country: "IN",
    is_remote: false, apply_url: "", company_logo: "",
    salary_min: "", salary_max: "", salary_currency: "INR",
  });

  useEffect(() => {
    if (!id || !user) return;
    supabase.from("jobs").select("*").eq("id", id).single().then(({ data, error }) => {
      if (error || !data) { toast.error("Job not found"); navigate("/recruiter-dashboard"); return; }
      if (data.created_by !== user.id) { toast.error("Not authorized"); navigate("/recruiter-dashboard"); return; }
      setForm({
        title: data.title || "",
        description: data.description || "",
        employment_type: data.employment_type || "FULL_TIME",
        company_name: data.company_name || "",
        address_locality: data.address_locality || "",
        address_country: data.address_country || "IN",
        is_remote: data.is_remote || false,
        apply_url: (data as any).apply_url || "",
        company_logo: data.company_logo || "",
        salary_min: data.salary_min?.toString() || "",
        salary_max: data.salary_max?.toString() || "",
        salary_currency: data.salary_currency || "INR",
      });
      if (data.company_logo) setImagePreview(data.company_logo);
      setFetching(false);
    });
  }, [id, user]);

  const set = (field: string, value: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const b64 = ev.target?.result as string;
      setImagePreview(b64);
      set("company_logo", b64);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("jobs").update({
        title: form.title.trim(),
        description: form.description.trim(),
        employment_type: form.employment_type as any,
        company_name: form.company_name.trim(),
        address_locality: form.address_locality.trim(),
        address_country: form.address_country,
        is_remote: form.is_remote,
        apply_url: form.apply_url || null,
        company_logo: form.company_logo || null,
        salary_min: form.salary_min ? parseInt(form.salary_min) : null,
        salary_max: form.salary_max ? parseInt(form.salary_max) : null,
        salary_currency: form.salary_currency,
      }).eq("id", id);
      if (error) throw error;
      setSaved(true);
      toast.success("Job updated!");
      setTimeout(() => navigate("/recruiter-dashboard"), 2000);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this job permanently?")) return;
    const { error } = await supabase.from("jobs").delete().eq("id", id!);
    if (error) { toast.error(error.message); return; }
    toast.success("Job deleted!");
    navigate("/recruiter-dashboard");
  };

  const cls = {
    input: "h-12 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-[#00A884]/40",
    textarea: "bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-[#00A884]/40 resize-none",
    label: "text-[10px] font-black uppercase tracking-widest text-slate-500",
    card: "bg-white/[0.03] border border-white/5 rounded-[24px] p-6 space-y-4",
  };

  if (fetching) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 className="w-8 h-8 animate-spin text-[#00A884]" />
    </div>
  );

  if (saved) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}
        className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
        <CheckCircle2 className="w-12 h-12 text-emerald-400" />
      </motion.div>
      <h2 className="text-3xl font-black text-white">Job Updated!</h2>
      <p className="text-slate-400">Redirecting...</p>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto pb-20 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate("/recruiter-dashboard")}
            className="text-slate-400 hover:text-white hover:bg-white/5 rounded-xl p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-black text-white">Edit Job</h1>
            <p className="text-slate-500 text-sm">Update your job posting</p>
          </div>
        </div>
        <Button onClick={handleDelete} variant="ghost"
          className="text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl gap-2 border border-red-400/20 text-sm">
          <Trash2 className="w-4 h-4" /> Delete
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#00A884]/10 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-[#00A884]" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">Job Details</h2>
          </div>
          <div className="space-y-2">
            <Label className={cls.label}>Job Title *</Label>
            <Input value={form.title} onChange={e => set("title", e.target.value)} required className={cls.input} />
          </div>
          <div className="space-y-2">
            <Label className={cls.label}>Description *</Label>
            <Textarea value={form.description} onChange={e => set("description", e.target.value)} required rows={6} className={cls.textarea} />
          </div>
          <div className="space-y-2">
            <Label className={cls.label}>Job Type</Label>
            <div className="flex flex-wrap gap-2">
              {JOB_TYPES.map(t => (
                <button key={t.value} type="button" onClick={() => set("employment_type", t.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${
                    form.employment_type === t.value ? "bg-[#00A884] text-white border-[#00A884]" : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                  }`}>{t.label}</button>
              ))}
            </div>
          </div>
        </div>

        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Building2 className="w-4 h-4 text-blue-400" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">Company</h2>
          </div>
          <div className="space-y-2">
            <Label className={cls.label}>Company Name *</Label>
            <Input value={form.company_name} onChange={e => set("company_name", e.target.value)} required className={cls.input} />
          </div>
          <div className="space-y-2">
            <Label className={cls.label}>Company Logo <span className="text-slate-600 normal-case font-normal">(optional)</span></Label>
            <div className="flex gap-2">
              <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
              <Button type="button" variant="outline" onClick={() => imgRef.current?.click()}
                className="h-12 px-4 border-white/10 bg-white/5 text-slate-400 hover:text-white rounded-2xl gap-2 shrink-0">
                <Upload className="w-4 h-4" /> Upload
              </Button>
              <Input value={form.company_logo} onChange={e => set("company_logo", e.target.value)}
                placeholder="or paste logo URL" className={cls.input} />
            </div>
            {imagePreview && (
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/10">
                <img src={imagePreview} alt="Logo" className="w-12 h-12 rounded-xl object-contain bg-white p-1" />
                <span className="text-slate-400 text-xs">Logo preview ✓</span>
              </div>
            )}
          </div>
        </div>

        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-purple-400" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">Location</h2>
          </div>
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
            <div>
              <p className="text-white font-black text-sm">Remote Position</p>
              <p className="text-slate-500 text-xs">Can work from anywhere</p>
            </div>
            <button type="button" onClick={() => set("is_remote", !form.is_remote)}>
              {form.is_remote ? <ToggleRight className="w-10 h-10 text-[#00A884]" /> : <ToggleLeft className="w-10 h-10 text-slate-600" />}
            </button>
          </div>
          <div className="space-y-2">
            <Label className={cls.label}>City *</Label>
            <Input value={form.address_locality} onChange={e => set("address_locality", e.target.value)} required className={cls.input} />
          </div>
        </div>

        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-yellow-500/10 rounded-lg flex items-center justify-center">
              <span className="text-yellow-400 text-sm font-black">₹</span>
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">Salary <span className="text-slate-600 normal-case font-normal text-xs">(optional)</span></h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label className={cls.label}>Currency</Label>
              <select value={form.salary_currency} onChange={e => set("salary_currency", e.target.value)}
                className="w-full h-12 bg-white/5 border border-white/10 rounded-2xl text-white px-3 text-sm font-bold focus:outline-none focus:border-[#00A884]/40">
                <option value="INR" className="bg-[#020617]">INR ₹</option>
                <option value="USD" className="bg-[#020617]">USD $</option>
                <option value="GBP" className="bg-[#020617]">GBP £</option>
                <option value="EUR" className="bg-[#020617]">EUR €</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label className={cls.label}>Min / yr</Label>
              <Input value={form.salary_min} onChange={e => set("salary_min", e.target.value)} placeholder="600000" type="number" className={cls.input} />
            </div>
            <div className="space-y-2">
              <Label className={cls.label}>Max / yr</Label>
              <Input value={form.salary_max} onChange={e => set("salary_max", e.target.value)} placeholder="1200000" type="number" className={cls.input} />
            </div>
          </div>
        </div>

        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-pink-500/10 rounded-lg flex items-center justify-center">
              <LinkIcon className="w-4 h-4 text-pink-400" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">Apply Link <span className="text-slate-600 normal-case font-normal text-xs">(optional)</span></h2>
          </div>
          <Input value={form.apply_url} onChange={e => set("apply_url", e.target.value)}
            placeholder="https://yourcompany.com/careers/apply" type="url" className={cls.input} />
        </div>

        <Button type="submit" disabled={loading}
          className="w-full h-16 bg-[#00A884] hover:bg-[#00C298] text-white font-black text-lg rounded-[20px] shadow-2xl border-none">
          {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <span className="flex items-center gap-3">Save Changes <ChevronRight className="w-5 h-5" /></span>}
        </Button>
      </form>
    </div>
  );
};
'@
[System.IO.File]::WriteAllText("$base\src\pages\EditJob.tsx", $editjob, [System.Text.UTF8Encoding]::new($false))
Write-Host "EditJob.tsx done" -ForegroundColor Green

# ============ 3. RECRUITER OVERVIEW WITH EDIT BUTTON ============
$overview = @'
import { useNavigate, useOutletContext } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase, Plus, Trash2, Loader2, Upload,
  Download, FileSpreadsheet, Eye, TrendingUp,
  Users, Pencil
} from "lucide-react";

export const RecruiterOverview = () => {
  const navigate = useNavigate();
  const {
    jobs = [], loadingJobs = false, uploading = false,
    uploadResult = null, handleFileUpload = () => {},
    downloadTemplate = () => {}, deleteJob = () => {}
  } = useOutletContext<any>();

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Jobs", value: jobs.length, icon: Briefcase, color: "text-[#00A884]", bg: "bg-[#00A884]/10" },
          { label: "Applications", value: "0", icon: Users, color: "text-blue-400", bg: "bg-blue-400/10" },
          { label: "Views", value: "0", icon: Eye, color: "text-purple-400", bg: "bg-purple-400/10" },
          { label: "Response Rate", value: "—", icon: TrendingUp, color: "text-yellow-400", bg: "bg-yellow-400/10" },
        ].map((s, i) => (
          <Card key={i} className="bg-white/[0.03] border border-white/5 rounded-[24px] p-5">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div className="text-2xl font-black text-white">{s.value}</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-0.5">{s.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Jobs List */}
        <div className="lg:col-span-2">
          <Card className="bg-white/[0.03] border border-white/5 rounded-[28px] overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-white">Your Job Postings</h2>
                <p className="text-slate-500 text-xs mt-0.5">{jobs.length} active listings</p>
              </div>
              <Button onClick={() => navigate("/recruiter-dashboard/post")}
                className="bg-[#00A884] hover:bg-[#00C298] text-white font-black rounded-xl h-9 px-4 border-none text-xs gap-1.5">
                <Plus className="w-4 h-4" /> Post Job
              </Button>
            </div>

            <div className="p-4 space-y-2 min-h-[200px]">
              {loadingJobs ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-8 h-8 animate-spin text-slate-500" />
                </div>
              ) : jobs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                    <Briefcase className="w-8 h-8 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-white font-black">No jobs posted yet</p>
                    <p className="text-slate-500 text-sm mt-1">Post your first job to start hiring</p>
                  </div>
                  <Button onClick={() => navigate("/recruiter-dashboard/post")}
                    className="bg-[#00A884] hover:bg-[#00C298] text-white font-black rounded-xl h-10 px-6 border-none gap-2">
                    <Plus className="w-4 h-4" /> Post Your First Job
                  </Button>
                </div>
              ) : (
                jobs.map((job: any) => (
                  <div key={job.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 group transition-all">
                    <div className="flex items-center gap-3 min-w-0">
                      {job.company_logo ? (
                        <img src={job.company_logo} alt="" className="w-10 h-10 rounded-xl object-contain bg-white p-1 shrink-0" />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-[#00A884]/10 flex items-center justify-center shrink-0">
                          <Briefcase className="w-5 h-5 text-[#00A884]" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-white font-black text-sm truncate">{job.title}</p>
                        <p className="text-slate-500 text-xs truncate">
                          {job.company_name} • {job.address_locality} • {job.employment_type?.replace("_", " ")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Badge className="bg-emerald-500/10 text-emerald-400 border-none text-[9px] font-black hidden md:flex">Live</Badge>
                      <Button variant="ghost" size="icon"
                        onClick={() => navigate(`/recruiter-dashboard/edit/${job.id}`)}
                        className="h-8 w-8 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteJob(job.id)}
                        className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* Right Panel */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-[#00A884]/20 to-emerald-900/20 border border-[#00A884]/20 rounded-[28px] p-6 space-y-4">
            <div className="w-12 h-12 bg-[#00A884]/20 rounded-2xl flex items-center justify-center">
              <Plus className="w-6 h-6 text-[#00A884]" />
            </div>
            <div>
              <h3 className="text-white font-black">Post a New Job</h3>
              <p className="text-slate-400 text-xs mt-1">Goes live instantly. Reach thousands of candidates.</p>
            </div>
            <Button onClick={() => navigate("/recruiter-dashboard/post")}
              className="w-full bg-[#00A884] hover:bg-[#00C298] text-white font-black rounded-xl h-10 border-none">
              Post Job Now
            </Button>
          </Card>

          <Card className="bg-white/[0.03] border border-white/5 rounded-[28px] p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                <FileSpreadsheet className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-black text-sm">Bulk Upload</h3>
                <p className="text-slate-500 text-xs">Multiple jobs via Excel</p>
              </div>
            </div>
            <div className="space-y-2">
              <input type="file" accept=".xlsx,.xls" onChange={handleFileUpload}
                className="hidden" id="bulk-upload" disabled={uploading} />
              <label htmlFor="bulk-upload"
                className="flex items-center justify-center gap-2 w-full h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl cursor-pointer text-white text-xs font-bold transition-all">
                {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                {uploading ? "Uploading..." : "Choose Excel File"}
              </label>
              <Button variant="ghost" onClick={downloadTemplate}
                className="w-full h-9 text-slate-400 hover:text-white border border-white/10 rounded-xl text-xs gap-1.5">
                <Download className="w-3.5 h-3.5" /> Download Template
              </Button>
            </div>
            {uploadResult && (
              <div className="p-3 rounded-xl bg-white/5 text-xs">
                <p className="text-emerald-400 font-bold">{uploadResult.success} jobs created</p>
                {uploadResult.failed > 0 && <p className="text-red-400">{uploadResult.failed} failed</p>}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
'@
[System.IO.File]::WriteAllText("$base\src\components\RecruiterOverview.tsx", $overview, [System.Text.UTF8Encoding]::new($false))
Write-Host "RecruiterOverview.tsx done" -ForegroundColor Green

# ============ 4. ROUTER WITH EDIT ROUTE ============
$router = @'
import { createBrowserRouter, Navigate } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { CandidateLogin } from "./pages/CandidateLogin";
import { CandidateDashboard } from "./pages/CandidateDashboard";
import { JobSearch } from "./pages/JobSearch";
import { ResumeWriting } from "./pages/ResumeWriting";
import { UpskillRoadmap } from "./pages/UpskillRoadmap";
import { RecruiterLanding } from "./pages/RecruiterLanding";
import { NotFound } from "./pages/NotFound";
import { ForgotPassword } from "./pages/ForgotPassword";
import { ResetPassword } from "./pages/ResetPassword";
import { UserAuth } from "./pages/UserAuth";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { CandidateOverview } from "./components/CandidateOverview";
import { JobList } from "./components/JobList";
import { JobCopilot } from "./pages/JobCopilot";
import { PlaceholderView } from "./components/dashboard/PlaceholderView";
import { RecruiterDashboard } from "./pages/RecruiterDashboard";
import { RecruiterOverview } from "./components/RecruiterOverview";
import { JobFeedManager } from "./pages/JobFeedManager";
import { ATSAnalyzer } from "./components/ats/ATSAnalyzer";
import { PremiumUpgrade } from "./pages/PremiumUpgrade";
import { TermsAndConditions } from "./pages/TermsAndConditions";
import { RefundPolicy } from "./pages/RefundPolicy";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { JobDetails } from "./pages/JobDetails";
import { RecruiterAuth } from "./pages/RecruiterAuth";
import { PostJob } from "./pages/PostJob";
import { EditJob } from "./pages/EditJob";
import { PaywallGate } from "./components/PaywallGate";
import { ResumeReview } from "./pages/ResumeReview";

export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/auth", element: <UserAuth /> },
  { path: "/login", element: <UserAuth /> },
  { path: "/forgot-password", element: <ForgotPassword /> },
  { path: "/reset-password", element: <ResetPassword /> },
  { path: "/terms", element: <TermsAndConditions /> },
  { path: "/refund", element: <RefundPolicy /> },
  { path: "/privacy", element: <PrivacyPolicy /> },
  { path: "/privacy-policy", element: <Navigate to="/privacy" replace /> },
  { path: "/jobs", element: <JobSearch /> },
  { path: "/jobs/:id", element: <JobDetails /> },
  { path: "/resume-review", element: <ResumeReview /> },
  { path: "/candidate/login", element: <CandidateLogin /> },
  { path: "/candidate/jobs", element: <JobSearch /> },
  { path: "/candidate/resume", element: <PaywallGate feature="AI Resume Builder" price={249}><ResumeWriting /></PaywallGate> },
  { path: "/candidate/upskill", element: <PaywallGate feature="Skill Roadmap" price={249}><UpskillRoadmap /></PaywallGate> },
  { path: "/ats-analyzer", element: <PaywallGate feature="ATS Scanner" price={249}><ATSAnalyzer /></PaywallGate> },
  {
    element: <ProtectedRoute allowedRole="candidate" />,
    children: [
      {
        path: "/candidate/dashboard",
        element: <CandidateDashboard />,
        children: [
          { index: true, element: <CandidateOverview /> },
          { path: "jobs", element: <JobList /> },
          { path: "resume", element: <PaywallGate feature="AI Resume Builder" price={249}><ResumeWriting /></PaywallGate> },
          { path: "upskill", element: <PaywallGate feature="Skill Roadmap" price={249}><UpskillRoadmap /></PaywallGate> },
          { path: "copilot", element: <PaywallGate feature="Mock Interview AI" price={249}><JobCopilot /></PaywallGate> },
          { path: "profile", element: <PlaceholderView /> },
          { path: "settings", element: <PlaceholderView /> },
        ],
      },
      { path: "/upgrade", element: <PremiumUpgrade /> },
    ],
  },
  { path: "/recruiter", element: <RecruiterLanding /> },
  { path: "/recruiter/login", element: <RecruiterAuth /> },
  {
    element: <ProtectedRoute allowedRole="recruiter" />,
    children: [
      {
        path: "/recruiter-dashboard",
        element: <RecruiterDashboard />,
        children: [
          { index: true, element: <RecruiterOverview /> },
          { path: "post", element: <PostJob /> },
          { path: "edit/:id", element: <EditJob /> },
          { path: "feeds", element: <JobFeedManager /> },
          { path: "team", element: <PlaceholderView /> },
          { path: "profile", element: <PlaceholderView /> },
          { path: "settings", element: <PlaceholderView /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFound /> },
]);
'@
[System.IO.File]::WriteAllText("$base\src\router.tsx", $router, [System.Text.UTF8Encoding]::new($false))
Write-Host "router.tsx done" -ForegroundColor Green

Write-Host "`nAll done! Now run:" -ForegroundColor Cyan
Write-Host "npm run build" -ForegroundColor Yellow
Write-Host "firebase deploy" -ForegroundColor Yellow
