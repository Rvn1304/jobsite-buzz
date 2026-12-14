import { useState, useRef, useEffect } from "react";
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
  const { user, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading) {
      if (!user || profile?.role !== "recruiter") {
        toast.error("Access denied. Only recruiters can post jobs.");
        navigate("/");
      }
    }
  }, [user, profile, authLoading, navigate]);
  const [posted, setPosted] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const imgRef = useRef<HTMLInputElement>(null);
  const [qrPreview, setQrPreview] = useState<string | null>(null);
  const qrRef = useRef<HTMLInputElement>(null);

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
    qr_code: "",
    salary_min: "",
    salary_max: "",
    salary_currency: "INR",
  });

  const set = (field: string, value: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 100 * 1024) { toast.error("Image size must be under 100KB"); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      const b64 = ev.target?.result as string;
      setImagePreview(b64);
      set("company_logo", b64);
    };
    reader.readAsDataURL(file);
  };

  const handleQrImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 100 * 1024) { toast.error("QR Code image size must be under 100KB"); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      const b64 = ev.target?.result as string;
      setQrPreview(b64);
      set("qr_code", b64);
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
        qr_code: form.qr_code || null,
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
    input: "h-12 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-[#39FF14]/40",
    textarea: "bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-[#39FF14]/40 resize-none",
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
            <Badge className="bg-[#39FF14]/10 text-[#39FF14] border-[#39FF14]/20 text-[9px] font-black uppercase">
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
            <div className="w-7 h-7 bg-[#39FF14]/10 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-[#39FF14]" />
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
                      ? "bg-[#39FF14] text-white border-[#39FF14]"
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
            <Label className={cls.label}>Company Logo <span className="text-slate-600 normal-case font-normal">(optional, max 100KB)</span></Label>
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
                <span className="text-slate-400 text-xs">Logo preview âœ“</span>
              </div>
            )}
          </div>
        </div>

        {/* QR Code */}
        <div className={cls.card}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-pink-500/10 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-pink-400" />
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">QR Code Image</h2>
          </div>

          <div className="space-y-2">
            <Label className={cls.label}>Upload QR Code <span className="text-slate-600 normal-case font-normal">(optional, max 100KB)</span></Label>
            <div className="flex gap-2">
              <input ref={qrRef} type="file" accept="image/*" className="hidden" onChange={handleQrImage} />
              <Button type="button" variant="outline" onClick={() => qrRef.current?.click()}
                className="h-12 px-4 border-white/10 bg-white/5 text-slate-400 hover:text-white rounded-2xl gap-2 shrink-0">
                <Upload className="w-4 h-4" /> Upload
              </Button>
              <Input value={form.qr_code} onChange={e => set("qr_code", e.target.value)}
                placeholder="or paste QR image URL" className={cls.input} />
            </div>
            {qrPreview && (
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/10">
                <img src={qrPreview} alt="QR Code" className="w-16 h-16 rounded-xl object-contain bg-white p-1" />
                <span className="text-slate-400 text-xs">QR Preview ✓</span>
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
                ? <ToggleRight className="w-10 h-10 text-[#39FF14]" />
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
              <span className="text-yellow-400 text-sm font-black">â‚¹</span>
            </div>
            <h2 className="font-black text-white text-sm uppercase tracking-widest">
              Salary <span className="text-slate-600 normal-case font-normal text-xs">(optional)</span>
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label className={cls.label}>Currency</Label>
              <select value={form.salary_currency} onChange={e => set("salary_currency", e.target.value)}
                className="w-full h-12 bg-white/5 border border-white/10 rounded-2xl text-white px-3 text-sm font-bold focus:outline-none focus:border-[#39FF14]/40">
                <option value="INR" className="bg-[#020617]">INR â‚¹</option>
                <option value="USD" className="bg-[#020617]">USD $</option>
                <option value="GBP" className="bg-[#020617]">GBP Â£</option>
                <option value="EUR" className="bg-[#020617]">EUR â‚¬</option>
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
          className="w-full h-16 bg-[#39FF14] hover:bg-[#00C298] text-white font-black text-lg rounded-[20px] shadow-2xl border-none transition-all hover:scale-[1.01]">
          {loading
            ? <Loader2 className="w-6 h-6 animate-spin" />
            : <span className="flex items-center gap-3">Post Job Now <ChevronRight className="w-5 h-5" /></span>}
        </Button>
        <p className="text-center text-slate-500 text-xs">Job goes live immediately on jobsite.buzz</p>
      </form>
    </div>
  );
};