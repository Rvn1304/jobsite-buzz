import React from 'react';
import { ShieldCheck, Star, Users, Award, Shield } from "lucide-react";
import { motion } from "framer-motion";

const TrustedCompanies = () => {
    const companies = [
        { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
        { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
        { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
        { name: "Spotify", logo: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg" },
        { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
        { name: "Airbnb", logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg" },
    ];

    return (
        <section className="py-28 bg-[#020617] overflow-hidden border-y border-white/5 relative">
            {/* Subtle background mesh */}
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center gap-20">
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center gap-6"
                    >
                        <div className="flex items-center gap-4">
                            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-[#39FF14]/40 to-transparent" />
                            <div className="p-2 bg-primary/10 rounded-xl border border-primary/20">
                                <Shield className="w-4 h-4 text-primary" />
                            </div>
                            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
                        </div>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.6em] text-center">
                            Strategic Engineering Partners
                        </span>
                    </motion.div>
                    
                    <div className="w-full flex flex-wrap justify-center items-center gap-16 md:gap-32">
                        {companies.map((company, index) => (
                            <motion.div 
                                key={company.name} 
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative"
                            >
                                <img
                                    src={company.logo}
                                    alt={company.name}
                                    className="h-7 md:h-10 grayscale opacity-20 brightness-200 group-hover:grayscale-0 group-hover:opacity-100 group-hover:brightness-100 transition-all duration-700 cursor-pointer hover:scale-125"
                                />
                                {/* Glowing Aura */}
                                <div className="absolute -inset-10 bg-gradient-to-tr from-primary/10 via-blue-500/5 to-transparent rounded-[3rem] scale-0 group-hover:scale-110 transition-transform duration-700 -z-10 blur-[40px] opacity-0 group-hover:opacity-100" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
            
            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        </section>
    );
};

export default TrustedCompanies;
