import { motion } from "framer-motion";
import AnimatedMesh from "../components/ui/AnimatedMesh";
import { scrollToSection } from "../utils/scroll";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedMesh />

      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
        <div className="absolute top-[15%] left-[12%] w-3 h-3 border rotate-45 animate-float" style={{ borderColor: "var(--accent)" }} />
        <div className="absolute top-[25%] right-[18%] w-2 h-2 rounded-full animate-float-delay" style={{ backgroundColor: "var(--blob-1)" }} />
        <div className="absolute bottom-[28%] left-[22%] w-4 h-4 border rotate-12 animate-float-delay-2" style={{ borderColor: "var(--blob-3)" }} />
        <div className="absolute top-[65%] right-[12%] w-2.5 h-2.5 rounded-full animate-float" style={{ backgroundColor: "var(--blob-4)" }} />
        <div className="absolute top-[35%] left-[6%] w-5 h-5 border rounded-full animate-float-delay" style={{ borderColor: "var(--accent)" }} />
        <div className="absolute bottom-[18%] right-[8%] w-3 h-3 border rotate-45 animate-float-delay-2" style={{ borderColor: "var(--blob-2)" }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="font-mono text-sm mb-6 tracking-[0.2em] uppercase" style={{ color: "var(--text-secondary)" }}>
            Hello, I'm
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold font-display tracking-tight leading-[1.1]">
            <span className="gradient-text-animated">Abhishek</span>
            <br />
            <span style={{ color: "var(--text-primary)" }}>Kishore Tulimalli</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-7 text-lg sm:text-xl md:text-2xl font-light font-display"
          style={{ color: "var(--text-secondary)" }}
        >
          AI & Data Science Student{" "}
          <span style={{ color: "var(--accent)" }}>|</span>{" "}
          Aspiring Full Stack Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          style={{ color: "var(--text-tertiary)" }}
        >
          Passionate about building intelligent, human-centered applications
          that merge the power of AI with elegant, full-stack solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection("projects")}
            className="btn-glow group relative px-8 py-3.5 rounded-xl font-semibold text-sm"
          >
            <span className="relative z-10 text-white">View Projects</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection("contact")}
            className="group relative px-8 py-3.5 rounded-xl font-semibold text-sm glass glass-hover"
            style={{ color: "var(--text-primary)" }}
          >
            <span className="relative">Contact Me</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mt-14 flex items-center justify-center gap-7"
        >
          {[
            { href: "https://github.com/Abhishek120507", label: "GitHub", icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg> },
            { href: "https://www.linkedin.com/in/abhishek-kishore-tulimalli-16610b387", label: "LinkedIn", icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
            { href: "mailto:abhishektulimalli@gmail.com", label: "Email", icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg> },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="transition-all hover:scale-110 duration-300" style={{ color: "var(--accent)" }} aria-label={s.label}>
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
