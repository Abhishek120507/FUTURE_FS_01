import { motion } from "framer-motion";

export default function DevAvatar() {
  return (
    <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto">
      <div className="absolute inset-0 rounded-full opacity-30 blur-3xl" style={{ background: "linear-gradient(135deg, var(--accent), var(--blob-2))" }} />

      <motion.svg
        viewBox="0 0 300 300"
        className="w-full h-full relative z-10"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="avatar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BD8D8B" />
            <stop offset="100%" stopColor="#806169" />
          </linearGradient>
          <linearGradient id="screen-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1A2338" />
            <stop offset="100%" stopColor="#101729" />
          </linearGradient>
        </defs>

        <path d="M100 220 Q150 200 200 220 L210 290 L90 290 Z" fill="url(#avatar-grad)" opacity="0.9" />
        <path d="M115 220 Q150 210 185 220 L190 250 Q150 240 110 250 Z" fill="white" opacity="0.15" />

        <circle cx="150" cy="140" r="55" fill="#e8ddd0" />

        <path d="M95 130 Q100 80 150 75 Q200 80 205 130 Q200 105 150 100 Q100 105 95 130 Z" fill="#2d1b0e" />
        <path d="M95 130 Q90 140 95 150 Q100 135 105 125 Z" fill="#2d1b0e" />
        <path d="M205 130 Q210 140 205 150 Q200 135 195 125 Z" fill="#2d1b0e" />

        <ellipse cx="130" cy="140" rx="6" ry="6.5" fill="#101729" />
        <ellipse cx="170" cy="140" rx="6" ry="6.5" fill="#101729" />
        <circle cx="132" cy="138" r="2" fill="white" />
        <circle cx="172" cy="138" r="2" fill="white" />

        <path d="M135 155 Q150 167 165 155" fill="none" stroke="#c4956a" strokeWidth="2" strokeLinecap="round" />

        <rect x="105" y="195" width="90" height="55" rx="6" fill="#1A2338" />
        <rect x="110" y="200" width="80" height="45" rx="3" fill="url(#screen-grad)" />

        <rect x="118" y="208" width="30" height="3" rx="1.5" fill="#BD8D8B" opacity="0.8" />
        <rect x="118" y="215" width="45" height="3" rx="1.5" fill="#E4C5C3" opacity="0.6" />
        <rect x="126" y="222" width="35" height="3" rx="1.5" fill="#806169" opacity="0.7" />
        <rect x="126" y="229" width="25" height="3" rx="1.5" fill="#BD8D8B" opacity="0.5" />
        <rect x="118" y="236" width="20" height="3" rx="1.5" fill="#E4C5C3" opacity="0.6" />

        <path d="M95 250 L105 250 L110 255 L190 255 L195 250 L205 250 L210 260 L90 260 Z" fill="#1A2338" />
      </motion.svg>

      <FloatingIcon delay={0} x={-15} y={10}>
        <text fontSize="18" fill="#BD8D8B" fontFamily="monospace">{'<>'}</text>
      </FloatingIcon>
      <FloatingIcon delay={1.5} x={15} y={5}>
        <text fontSize="16" fill="#E4C5C3" fontFamily="monospace">{'{ }'}</text>
      </FloatingIcon>
      <FloatingIcon delay={0.8} x={-5} y={-15}>
        <text fontSize="14" fill="#806169" fontFamily="monospace">{'</>'}</text>
      </FloatingIcon>
      <FloatingIcon delay={2.2} x={20} y={-10}>
        <text fontSize="15" fill="#BD8D8B" fontFamily="monospace">{'( )'}</text>
      </FloatingIcon>
      <FloatingIcon delay={1.2} x={-20} y={-5}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#BD8D8B" opacity="0.6" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#BD8D8B" strokeWidth="1.5" fill="none" opacity="0.4" />
        </svg>
      </FloatingIcon>
    </div>
  );
}

function FloatingIcon({ children, delay, x, y }: { children: React.ReactNode; delay: number; x: number; y: number }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: `calc(50% + ${x}%)`, top: `calc(50% + ${y}%)` }}
      animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
