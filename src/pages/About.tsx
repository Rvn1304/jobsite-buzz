import React from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Sparkles, Globe, Shield, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Background3D from "../components/Background3D";
import Footer from "../components/Footer";
import { Button } from "@/components/ui/button";

export const About = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden">
      <Helmet>
        <title>About Us | jobsite.buzz</title>
        <meta
          name="description"
          content="Learn about Jobsite.buzz, our AI career matching network, ATS resume analyzer, and mission to connect talent directly with verified roles."
        />
      </Helmet>

      <Background3D />
      <Navbar />

      <main className="flex-1 relative z-10 pt-40 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-[#39FF14]/10 rounded-[28px] mb-8 border border-[#39FF14]/20 shadow-2xl">
              <Sparkles className="w-10 h-10 text-[#39FF14]" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-6 text-white uppercase">
              About{" "}
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#0FF0FC] to-[#1F51FF] italic pr-4">
                Jobsite.buzz
              </span>
            </h1>
            <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto leading-relaxed">
              We are building a faster, transparent career network powered by direct role indexing,
              AI resume optimization, and verified employer connections.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white/[0.03] backdrop-blur-2xl rounded-3xl p-8 border border-white/10">
              <Globe className="w-8 h-8 text-[#0FF0FC] mb-4" />
              <h2 className="text-xl font-black uppercase tracking-tight mb-3">Verified Opportunities</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Curated local and global remote roles indexed directly from trusted hiring teams and partner feeds.
              </p>
            </div>
            <div className="bg-white/[0.03] backdrop-blur-2xl rounded-3xl p-8 border border-white/10">
              <Zap className="w-8 h-8 text-[#39FF14] mb-4" />
              <h2 className="text-xl font-black uppercase tracking-tight mb-3">AI Career Engines</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Instant ATS compatibility scoring, tailored resume enhancements, and structured upskilling roadmaps.
              </p>
            </div>
            <div className="bg-white/[0.03] backdrop-blur-2xl rounded-3xl p-8 border border-white/10">
              <Shield className="w-8 h-8 text-blue-400 mb-4" />
              <h2 className="text-xl font-black uppercase tracking-tight mb-3">Direct Hiring Access</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Streamlined candidate and recruiter dashboards designed to eliminate friction from application to offer.
              </p>
            </div>
          </div>

          <div className="text-center flex flex-wrap items-center justify-center gap-4">
            <Link to="/jobs">
              <Button className="h-12 px-8 rounded-xl bg-[#39FF14] hover:bg-[#2edf0d] text-black font-black uppercase tracking-wider">
                Explore Live Jobs <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="h-12 px-8 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider">
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
