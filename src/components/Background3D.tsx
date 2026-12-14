import React from 'react';
import { motion } from "framer-motion";

const Background3D = () => {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none bg-[#020617] selection:bg-primary/30">
      {/* Primary Atmospheric Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[160px] animate-pulse" />
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[70%] bg-[#1F51FF]/5 rounded-full blur-[140px] animate-pulse" style={{ animationDelay: '3s' }} />
      <div className="absolute top-[40%] right-[10%] w-[30%] h-[30%] bg-[#0FF0FC]/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '5s' }} />
      
      {/* Dynamic Moving Nodes */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: Math.random() * 0.3,
            scale: Math.random() * 1.5,
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%"
          }}
          animate={{
            x: [
              Math.random() * 100 + "%",
              Math.random() * 100 + "%",
              Math.random() * 100 + "%"
            ],
            y: [
              Math.random() * 100 + "%",
              Math.random() * 100 + "%",
              Math.random() * 100 + "%"
            ],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 20 + Math.random() * 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute w-1 h-1 bg-white/20 rounded-full blur-[1px]"
        />
      ))}

      {/* Cyber Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]" 
        style={{ 
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }} 
      />

      {/* Grainy Noise Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay pointer-events-none" />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-gradient(circle_at_center,transparent_0%,#020617_100%) opacity-60" />
    </div>
  );
};

export default Background3D;
