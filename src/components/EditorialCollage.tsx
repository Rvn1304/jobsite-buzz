import { motion } from "framer-motion";

interface ClippingTile {
  id: string;
  colSpan?: string;
  badge?: string;
  headline: string;
  subline: string;
  body: string;
  darkMask?: boolean;
  offsetY?: string;
}

const COLLAGE_TILES: ClippingTile[] = [
  {
    id: "clip-extra",
    badge: "EXTRA",
    headline: "184 PSU POSTS",
    subline: "WAPCOS • JAL SHAKTI",
    body: "Field Engineers, Team Leaders & Technical Experts across UP, NE & Pan India.",
    offsetY: "translate-y-0",
  },
  {
    id: "clip-mask-1",
    headline: "SKYLINE",
    subline: "DISPATCH // 2026",
    body: "Direct classifieds ingestion from regional print gazettes & official notices.",
    darkMask: true,
    offsetY: "-translate-y-2",
  },
  {
    id: "clip-bel",
    badge: "NOTICE",
    headline: "BEL WALK-IN",
    subline: "155 ENGINEER ROLES",
    body: "Trainee Engineer-I & Officer-I across Electronics, Mechanical, CS & Finance.",
    offsetY: "translate-y-1",
  },
  {
    id: "clip-amtron",
    headline: "GUWAHATI",
    subline: "AMTRON • ASSAM",
    body: "DevOps & Cloud Specialist, Storage & DR, Network Security & Trainee SDE.",
    darkMask: true,
    offsetY: "translate-y-2",
  },
  {
    id: "clip-rgu",
    badge: "EDITION",
    headline: "₹80.4K / MO",
    subline: "ROYAL GLOBAL UNIV.",
    body: "Research Associate-III DHR Technical Resource Centre. Interview Dec 18.",
    offsetY: "-translate-y-1",
  },
  {
    id: "clip-mask-2",
    headline: "INDEXED",
    subline: "REAL-TIME PARSER",
    body: "Converting unstructured print circulars into structured, searchable career cards.",
    darkMask: true,
    offsetY: "translate-y-0",
  },
];

export const EditorialCollage = ({ compact = false }: { compact?: boolean }) => {
  return (
    <div
      className={`relative w-full overflow-hidden select-none ${
        compact ? "h-full opacity-25 pointer-events-none" : "rounded-[28px] border border-cyan-400/25 bg-[#040B14] p-3"
      }`}
    >
      {/* Sliced Monochrome Newspaper Collage Grid */}
      <div className="grid grid-cols-3 gap-1.5 relative">
        {COLLAGE_TILES.map((tile, idx) => (
          <motion.div
            key={tile.id}
            initial={compact ? false : { opacity: 0, y: 12 }}
            whileInView={compact ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className={`relative overflow-hidden border p-2.5 ${tile.offsetY || ""} ${
              tile.darkMask
                ? "bg-[#060B12] border-white/10 text-slate-200"
                : "bg-[#EAE6DF] border-black/20 text-[#0B0F17]"
            }`}
          >
            {/* Cut-edge paper slice accent */}
            <div
              className={`flex items-center justify-between border-b pb-1 mb-1.5 ${
                tile.darkMask ? "border-white/15" : "border-black/25"
              }`}
            >
              <span className="font-mono text-[8px] font-bold tracking-widest uppercase opacity-75">
                {tile.subline}
              </span>
              {tile.badge && (
                <span
                  className={`px-1.5 py-0.5 text-[8px] font-black tracking-wider uppercase ${
                    tile.darkMask ? "bg-cyan-400 text-[#030912]" : "bg-[#0B0F17] text-[#EAE6DF]"
                  }`}
                >
                  {tile.badge}
                </span>
              )}
            </div>

            <div
              style={{ fontFamily: "'Lora', Georgia, serif" }}
              className="text-sm sm:text-base font-bold leading-tight tracking-tight mb-1 uppercase"
            >
              {tile.headline}
            </div>

            <p
              style={{ fontFamily: "'Lora', Georgia, serif" }}
              className={`text-[9px] leading-[1.3] line-clamp-3 ${
                tile.darkMask ? "text-slate-400" : "text-slate-700"
              }`}
            >
              {tile.body}
            </p>

            {/* Brutalist halftone black-ink slash across selected tiles */}
            {idx % 2 === 1 && (
              <div className="absolute -bottom-2 -right-2 w-12 h-10 bg-black/85 rotate-12 pointer-events-none" />
            )}
          </motion.div>
        ))}
      </div>

      {!compact && (
        <>
          {/* Cyan Scanline Beam */}
          <motion.div
            animate={{ y: ["-10%", "110%", "-10%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_16px_rgba(34,211,238,0.9)] pointer-events-none"
          />

          {/* Floating Glassmorphic Verification Overlay */}
          <div className="mt-3 glass-panel rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-cyan-300">
                Print-to-Digital Pipeline
              </div>
              <div className="text-xs font-bold text-white mt-0.5">
                Newspaper Classifieds &amp; PSU Circulars → Live Cards
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 font-mono text-[10px] font-bold shrink-0">
              165+ INDEXED
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default EditorialCollage;
