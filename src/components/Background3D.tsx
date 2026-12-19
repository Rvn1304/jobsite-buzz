import { motion } from "framer-motion";

interface GlassCubeProps {
  size: number;
  top: string;
  left?: string;
  right?: string;
  delay?: number;
  duration?: number;
  rotateX?: number;
  rotateY?: number;
}

const FloatingGlassCube = ({
  size,
  top,
  left,
  right,
  delay = 0,
  duration = 12,
  rotateX = 24,
  rotateY = -30,
}: GlassCubeProps) => {
  const half = size / 2;
  const faceStyle: React.CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    background:
      "linear-gradient(135deg, rgba(34, 211, 238, 0.16) 0%, rgba(14, 116, 144, 0.04) 60%, rgba(255, 255, 255, 0.08) 100%)",
    border: "1px solid rgba(103, 232, 249, 0.28)",
    boxShadow: "inset 0 0 18px rgba(34, 211, 238, 0.12)",
    backdropFilter: "blur(6px)",
    borderRadius: "6px",
  };

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: 0, rotateX, rotateY, rotateZ: 0 }}
      animate={{
        y: [-14, 14, -14],
        rotateX: [rotateX, rotateX + 16, rotateX],
        rotateY: [rotateY, rotateY + 24, rotateY],
        rotateZ: [0, 8, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
      style={{
        position: "absolute",
        top,
        left,
        right,
        width: size,
        height: size,
        transformStyle: "preserve-3d",
        perspective: 800,
      }}
      className="pointer-events-none hidden sm:block"
    >
      <div style={{ ...faceStyle, transform: `translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateY(180deg) translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateY(90deg) translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateY(-90deg) translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateX(90deg) translateZ(${half}px)` }} />
      <div style={{ ...faceStyle, transform: `rotateX(-90deg) translateZ(${half}px)` }} />
    </motion.div>
  );
};

const FloatingGlassPrism = ({
  size,
  top,
  left,
  right,
  delay = 0,
}: {
  size: number;
  top: string;
  left?: string;
  right?: string;
  delay?: number;
}) => (
  <motion.svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    initial={{ y: 0, rotate: 0 }}
    animate={{ y: [-10, 12, -10], rotate: [0, 15, 0] }}
    transition={{ duration: 10, delay, repeat: Infinity, ease: "easeInOut" }}
    style={{ position: "absolute", top, left, right }}
    className="pointer-events-none opacity-75 drop-shadow-[0_0_18px_rgba(34,211,238,0.22)] hidden md:block"
  >
    <polygon
      points="32,6 58,52 6,52"
      fill="rgba(34, 211, 238, 0.08)"
      stroke="rgba(103, 232, 249, 0.35)"
      strokeWidth="1.5"
    />
    <line
      x1="32"
      y1="6"
      x2="38"
      y2="52"
      stroke="rgba(255, 255, 255, 0.22)"
      strokeWidth="1"
    />
  </motion.svg>
);

const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#030912] selection:bg-cyan-400/30">
      {/* Volumetric Teal & Obsidian Radial Glows */}
      <div
        className="absolute top-[-15%] left-[12%] w-[55%] h-[55%] rounded-full blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-[25%] right-[-8%] w-[45%] h-[55%] rounded-full blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-10%] left-[25%] w-[50%] h-[45%] rounded-full blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%)" }}
      />

      {/* Subtle Glass Perspective Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(103, 232, 249, 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(103, 232, 249, 0.6) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      {/* Floating 3D Glass Cubes & Prisms */}
      <FloatingGlassCube size={56} top="12%" left="4%" delay={0} duration={13} rotateX={28} rotateY={-32} />
      <FloatingGlassCube size={68} top="8%" right="5%" delay={1.2} duration={15} rotateX={20} rotateY={35} />
      <FloatingGlassCube size={44} top="44%" left="2%" delay={2.1} duration={11} rotateX={32} rotateY={-20} />
      <FloatingGlassCube size={52} top="66%" right="4%" delay={0.8} duration={14} rotateX={18} rotateY={28} />
      <FloatingGlassPrism size={42} top="28%" right="16%" delay={1.5} />
      <FloatingGlassPrism size={36} top="78%" left="8%" delay={0.4} />

      {/* Subtle Vignette */}
      <div
        className="absolute inset-0 opacity-70"
        style={{ background: "radial-gradient(circle at center, transparent 20%, #030912 100%)" }}
      />
    </div>
  );
};

export default Background3D;
