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
          { label: "Active Jobs", value: jobs.length, icon: Briefcase, color: "text-[#39FF14]", bg: "bg-[#39FF14]/10" },
          { label: "Applications", value: "0", icon: Users, color: "text-blue-400", bg: "bg-blue-400/10" },
          { label: "Views", value: "0", icon: Eye, color: "text-purple-400", bg: "bg-purple-400/10" },
          { label: "Response Rate", value: "â€”", icon: TrendingUp, color: "text-yellow-400", bg: "bg-yellow-400/10" },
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
                className="bg-[#39FF14] hover:bg-[#00C298] text-slate-950 font-black rounded-xl h-9 px-4 border-none text-xs gap-1.5">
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
                    className="bg-[#39FF14] hover:bg-[#00C298] text-slate-950 font-black rounded-xl h-10 px-6 border-none gap-2">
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
                        <div className="w-10 h-10 rounded-xl bg-[#39FF14]/10 flex items-center justify-center shrink-0">
                          <Briefcase className="w-5 h-5 text-[#39FF14]" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-white font-black text-sm truncate">{job.title}</p>
                        <p className="text-slate-500 text-xs truncate">
                          {job.company_name} â€¢ {job.address_locality} â€¢ {job.employment_type?.replace("_", " ")}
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
          <Card className="bg-gradient-to-br from-[#39FF14]/20 to-emerald-900/20 border border-[#39FF14]/20 rounded-[28px] p-6 space-y-4">
            <div className="w-12 h-12 bg-blue-950/20 rounded-2xl flex items-center justify-center">
              <Plus className="w-6 h-6 text-blue-950" />
            </div>
            <div>
              <p className="text-blue-950 font-black text-lg">Post a New Job</p>
              <p className="text-blue-900/80 text-xs mt-1 font-semibold">Goes live instantly. Reach thousands of candidates.</p>
            </div>
            <Button onClick={() => navigate("/recruiter-dashboard/post")}
              className="w-full bg-slate-950 hover:bg-slate-900 text-[#39FF14] font-black rounded-xl h-10 border-none">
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