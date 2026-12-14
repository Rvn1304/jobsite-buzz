import { useState, useEffect } from "react";
import { ArrowUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 30 }}
          transition={{ duration: 0.4, ease: "circOut" }}
          className="fixed bottom-10 right-10 z-[100]"
        >
          <Button
            size="icon"
            className="w-16 h-16 rounded-[24px] bg-white text-black hover:bg-slate-100 shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:scale-110 active:scale-95 transition-all relative group overflow-hidden border-none"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Re-initialize Scroll"
          >
            {/* Inner Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <Zap className="w-6 h-6 z-10 group-hover:fill-black transition-all" />
            
            {/* Animated Ring Decor */}
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="absolute inset-[-4px] border border-white/10 rounded-[28px] opacity-20 pointer-events-none"
            />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
