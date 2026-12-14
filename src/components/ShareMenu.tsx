import React from "react";
import { 
  Facebook, 
  Linkedin, 
  Share2, 
  MessageCircle, 
  Send, 
  Instagram,
  X as XIcon,
  Copy,
  Twitter,
  Check
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ShareMenuProps {
  url: string;
  title: string;
  variant?: "default" | "outline" | "ghost";
  iconOnly?: boolean;
  className?: string;
}

export const ShareMenu = ({ url, title, variant = "outline", iconOnly = false, className }: ShareMenuProps) => {
  const fullUrl = url.startsWith('http') ? url : window.location.origin + url;
  const encodedUrl = encodeURIComponent(fullUrl);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    { 
        name: "LinkedIn", 
        icon: <Linkedin className="w-4 h-4" />, 
        url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, 
        color: "text-[#0077b5]",
        bg: "bg-[#0077b5]/10"
    },
    { 
        name: "Twitter", 
        icon: <Twitter className="w-4 h-4" />, 
        url: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`, 
        color: "text-white",
        bg: "bg-white/10"
    },
    { 
        name: "Telegram", 
        icon: <Send className="w-4 h-4" />, 
        url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`, 
        color: "text-[#0088cc]",
        bg: "bg-[#0088cc]/10"
    },
    { 
        name: "WhatsApp", 
        icon: <MessageCircle className="w-4 h-4" />, 
        url: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`, 
        color: "text-[#25d366]",
        bg: "bg-[#25d366]/10"
    }
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      toast.success("Identity link copied to secure storage");
    } catch (err) {
      toast.error("Security breach: Failed to copy link");
    }
  };

  const handleShare = (linkUrl: string) => {
      window.open(linkUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
            variant={variant} 
            size={iconOnly ? "icon" : "default"} 
            className={`gap-3 rounded-2xl transition-all hover:scale-105 active:scale-95 ${variant === 'ghost' ? 'text-slate-400 hover:text-white hover:bg-white/5' : ''} ${className || ""}`}
        >
          <Share2 className="w-4 h-4" />
          {!iconOnly && <span className="font-bold uppercase tracking-widest text-[10px]">Deploy Share</span>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-3 bg-[#020617]/95 backdrop-blur-3xl border-white/10 shadow-2xl rounded-[28px] animate-in fade-in slide-in-from-top-2 duration-300">
        <DropdownMenuLabel className="px-4 py-2 mb-2">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#39FF14]">Protocol: Share</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Global Link Distribution</div>
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator className="bg-white/5 mb-2 mx-1" />
        
        <div className="grid grid-cols-2 gap-2 mb-2">
            {shareLinks.map((link) => (
              <DropdownMenuItem
                key={link.name}
                className="flex flex-col items-center justify-center gap-2 py-4 px-2 cursor-pointer hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/5 group"
                onClick={() => handleShare(link.url)}
              >
                <div className={`p-2.5 rounded-xl ${link.bg} ${link.color} transition-transform group-hover:scale-110 shadow-lg`}>
                  {link.icon}
                </div>
                <span className="font-bold text-[10px] uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">{link.name}</span>
              </DropdownMenuItem>
            ))}
        </div>

        <DropdownMenuSeparator className="bg-white/5 mb-2 mx-1" />

        <DropdownMenuItem
            className="flex items-center justify-between py-3.5 px-4 cursor-pointer bg-white/5 hover:bg-white/10 rounded-xl transition-all group"
            onClick={handleCopyLink}
        >
            <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-500/10 text-slate-400 group-hover:text-white rounded-lg transition-colors">
                    <Copy className="w-3.5 h-3.5" />
                </div>
                <span className="font-black text-[10px] uppercase tracking-[0.1em] text-slate-300">Copy Link</span>
            </div>
            <div className="text-[10px] font-black uppercase text-[#39FF14] opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">Ready</div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};


