import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface BlobConfig {
  varName: string;
  size: string;
  initialX: string;
  initialY: string;
  animation: string;
}

const blobConfigs: BlobConfig[] = [
  { varName: "--blob-1", size: "w-[500px] h-[500px] sm:w-[650px] sm:h-[650px]", initialX: "left-[10%]", initialY: "top-[15%]", animation: "blob-drift-1" },
  { varName: "--blob-2", size: "w-[450px] h-[450px] sm:w-[600px] sm:h-[600px]", initialX: "right-[5%]", initialY: "top-[5%]", animation: "blob-drift-2" },
  { varName: "--blob-3", size: "w-[400px] h-[400px] sm:w-[550px] sm:h-[550px]", initialX: "left-[30%]", initialY: "bottom-[10%]", animation: "blob-drift-3" },
  { varName: "--blob-4", size: "w-[350px] h-[350px] sm:w-[500px] sm:h-[500px]", initialX: "right-[20%]", initialY: "bottom-[20%]", animation: "blob-drift-4" },
  { varName: "--blob-5", size: "w-[300px] h-[300px] sm:w-[450px] sm:h-[450px]", initialX: "left-[50%]", initialY: "top-[40%]", animation: "blob-drift-5" },
];

export default function AnimatedMesh() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const px = useSpring(mouseX, { stiffness: 40, damping: 20, mass: 1.5 });
  const py = useSpring(mouseY, { stiffness: 40, damping: 20, mass: 1.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 60);
      mouseY.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * 60);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {blobConfigs.map((blob, i) => (
        <motion.div
          key={i}
          style={{ x: i % 2 === 0 ? px : undefined, y: i % 2 === 0 ? py : undefined }}
          className={`absolute ${blob.initialX} ${blob.initialY} ${blob.size} rounded-full blur-[100px] ${blob.animation}`}
        >
          <div
            className="w-full h-full rounded-full"
            style={{ backgroundColor: `var(${blob.varName})` }}
          />
        </motion.div>
      ))}

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, var(--grid-dot) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0" style={{ background: "var(--vignette)" }} />
    </div>
  );
}
