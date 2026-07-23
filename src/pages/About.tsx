import { motion } from "framer-motion";
import ScrollReveal from "../components/ui/ScrollReveal";
import DevAvatar from "../components/ui/DevAvatar";

export default function About() {
  return (
    <section id="about" className="section-padding px-5" style={{ backgroundColor: "var(--bg-alt)" }}>
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-3">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-mauve to-blush rounded-full mb-14" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <ScrollReveal delay={0.1} className="lg:col-span-2">
            <DevAvatar />
          </ScrollReveal>

          <div className="lg:col-span-3 space-y-5">
            <ScrollReveal delay={0.15}>
              <p className="leading-relaxed text-lg" style={{ color: "var(--text-secondary)" }}>
                I'm <span style={{ color: "var(--text-primary)" }} className="font-medium">Abhishek Kishore Tulimalli</span>, a{" "}
                <span className="font-medium" style={{ color: "var(--accent)" }}>1st year B.Tech student</span> in{" "}
                <span className="font-medium" style={{ color: "var(--accent)" }}>Artificial Intelligence and Data Science</span>{" "}
                (2025–2026), passionate about combining AI with full-stack development to build meaningful solutions.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Before entering the world of AI, I completed my schooling at{" "}
                <span style={{ color: "var(--text-primary)" }}>St. John's High School</span> with the{" "}
                <span style={{ color: "var(--text-primary)" }}>JEE Main group</span> in 11th and 12th, where I first discovered
                my love for programming through C++ and Python. That foundation led me to choose
                AI & Data Science as my path.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                My career goal is to become a{" "}
                <span className="font-medium" style={{ color: "var(--accent)" }}>full-stack developer with strong AI integration skills</span>{" "}
                — someone who can build intelligent, end-to-end solutions that make a real difference.
                I'm currently expanding my web development skills alongside my AI studies, and I believe
                the intersection of these fields is where the most exciting work happens.
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { emoji: "🤖", label: "Focus", value: "AI + Full Stack Dev" },
            { emoji: "📍", label: "Location", value: "India" },
            { emoji: "🎓", label: "Currently", value: "B.Tech 1st Year" },
            { emoji: "🚀", label: "Goal", value: "Full Stack + AI" },
          ].map((item, i) => (
            <ScrollReveal key={item.label} delay={0.05 * i}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="glass glass-hover rounded-xl p-5 text-center cursor-default"
              >
                <span className="text-2xl">{item.emoji}</span>
                <p className="text-[11px] uppercase tracking-widest mt-3 font-mono" style={{ color: "var(--text-secondary)" }}>
                  {item.label}
                </p>
                <p className="font-medium mt-1 text-sm" style={{ color: "var(--text-primary)" }}>{item.value}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
