import { motion } from "framer-motion";
import EditorialCollage from "./EditorialCollage";

interface MosaicRow {
  y: number;
  segments: Array<{ x: number; w: number; color: string; opacity?: number }>;
}

// Data-mosaic cyber silhouette inspired by glitch code-stream portrait aesthetic
const SILHOUETTE_ROWS: MosaicRow[] = [
  { y: 18, segments: [{ x: 108, w: 68, color: "#94A3B8" }, { x: 182, w: 32, color: "#E2E8F0" }] },
  { y: 26, segments: [{ x: 92, w: 94, color: "#E2E8F0" }, { x: 194, w: 46, color: "#67E8F9" }] },
  { y: 34, segments: [{ x: 76, w: 54, color: "#64748B" }, { x: 136, w: 86, color: "#F8FAFC" }, { x: 228, w: 28, color: "#38BDF8" }] },
  { y: 42, segments: [{ x: 64, w: 74, color: "#22D3EE" }, { x: 146, w: 92, color: "#CBD5E1" }] },
  { y: 50, segments: [{ x: 52, w: 66, color: "#34D399" }, { x: 124, w: 104, color: "#0FF0FC" }, { x: 234, w: 22, color: "#A78BFA" }] },
  { y: 58, segments: [{ x: 48, w: 84, color: "#38BDF8" }, { x: 138, w: 88, color: "#E2E8F0" }, { x: 232, w: 18, color: "#67E8F9" }] },
  { y: 66, segments: [{ x: 56, w: 70, color: "#22D3EE" }, { x: 134, w: 96, color: "#818CF8" }] },
  { y: 74, segments: [{ x: 44, w: 56, color: "#A78BFA" }, { x: 106, w: 112, color: "#22D3EE" }, { x: 224, w: 28, color: "#F8FAFC" }] },
  { y: 82, segments: [{ x: 62, w: 78, color: "#C084FC" }, { x: 148, w: 82, color: "#38BDF8" }] },
  { y: 90, segments: [{ x: 40, w: 64, color: "#F472B6" }, { x: 110, w: 106, color: "#67E8F9" }, { x: 222, w: 24, color: "#94A3B8" }] },
  { y: 98, segments: [{ x: 58, w: 82, color: "#FB923C" }, { x: 146, w: 86, color: "#22D3EE" }] },
  { y: 106, segments: [{ x: 68, w: 72, color: "#F472B6" }, { x: 148, w: 76, color: "#A78BFA" }, { x: 230, w: 20, color: "#38BDF8" }] },
  { y: 114, segments: [{ x: 74, w: 88, color: "#60A5FA" }, { x: 168, w: 58, color: "#22D3EE" }] },
  { y: 122, segments: [{ x: 82, w: 64, color: "#38BDF8" }, { x: 152, w: 68, color: "#E2E8F0" }] },
  { y: 130, segments: [{ x: 88, w: 76, color: "#A78BFA" }, { x: 170, w: 56, color: "#0FF0FC" }] },
  { y: 138, segments: [{ x: 84, w: 88, color: "#67E8F9" }, { x: 178, w: 46, color: "#38BDF8" }] },
  { y: 146, segments: [{ x: 76, w: 80, color: "#FBBF24" }, { x: 162, w: 56, color: "#22D3EE" }] },
  { y: 154, segments: [{ x: 68, w: 76, color: "#F59E0B" }, { x: 150, w: 66, color: "#38BDF8" }] },
  { y: 162, segments: [{ x: 56, w: 94, color: "#FDE68A" }, { x: 156, w: 56, color: "#67E8F9" }] },
  { y: 170, segments: [{ x: 42, w: 108, color: "#F8FAFC" }, { x: 156, w: 64, color: "#22D3EE" }] },
  { y: 178, segments: [{ x: 28, w: 124, color: "#E2E8F0" }, { x: 158, w: 68, color: "#38BDF8" }] },
  { y: 186, segments: [{ x: 16, w: 136, color: "#F8FAFC" }, { x: 160, w: 84, color: "#22D3EE" }] },
  { y: 194, segments: [{ x: 10, w: 98, color: "#E2E8F0" }, { x: 114, w: 88, color: "#0FF0FC" }, { x: 210, w: 56, color: "#64748B" }] },
  { y: 202, segments: [{ x: 14, w: 84, color: "#C084FC" }, { x: 104, w: 112, color: "#38BDF8" }, { x: 222, w: 48, color: "#A78BFA" }] },
  { y: 210, segments: [{ x: 8, w: 108, color: "#A78BFA" }, { x: 122, w: 96, color: "#67E8F9" }, { x: 224, w: 52, color: "#FDE68A" }] },
];

export const NeuralMosaicVisual = () => {
  return (
    <div className="relative w-full h-[320px] sm:h-[360px] flex items-center justify-center select-none overflow-hidden rounded-2xl">
      {/* Subtle Sliced Editorial Newspaper Collage Texture Layer */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center mask-image">
        <EditorialCollage compact />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at center, rgba(3, 9, 18, 0.25) 0%, rgba(3, 9, 18, 0.92) 78%)" }}
      />

      {/* Ambient Radial Aura */}
      <div
        className="absolute inset-0 rounded-full blur-[80px] opacity-60 pointer-events-none"
        style={{ background: "radial-gradient(circle at 55% 45%, rgba(34, 211, 238, 0.25), rgba(139, 92, 246, 0.12), transparent 70%)" }}
      />

      {/* Code-Mosaic Silhouette SVG */}
      <motion.svg
        viewBox="0 0 280 230"
        className="w-[270px] sm:w-[310px] h-auto relative z-10 drop-shadow-[0_0_24px_rgba(34,211,238,0.28)]"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        {SILHOUETTE_ROWS.map((row, idx) => (
          <motion.g
            key={row.y}
            animate={{ x: [0, idx % 2 === 0 ? 3 : -3, 0] }}
            transition={{ duration: 4 + (idx % 5), repeat: Infinity, ease: "easeInOut" }}
          >
            {row.segments.map((seg, sIdx) => (
              <rect
                key={`${row.y}-${sIdx}`}
                x={seg.x}
                y={row.y}
                width={seg.w}
                height={4.2}
                rx={2}
                fill={seg.color}
                fillOpacity={0.86}
              />
            ))}
          </motion.g>
        ))}
      </motion.svg>
    </div>
  );
};

export default NeuralMosaicVisual;
