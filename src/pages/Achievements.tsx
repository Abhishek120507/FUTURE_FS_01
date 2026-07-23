import { motion } from "framer-motion";
import ScrollReveal from "../components/ui/ScrollReveal";
import { achievements } from "../data/achievements";

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding px-5" style={{ backgroundColor: "var(--bg-alt)" }}>
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-3">
            Achievements &{" "}
            <span className="gradient-text">Recognitions</span>
          </h2>
          <p className="mb-14" style={{ color: "var(--text-secondary)" }}>
            Milestones and recognitions along my journey
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-mauve to-blush rounded-full mb-16" />
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px" style={{ background: "linear-gradient(to bottom, var(--accent), var(--blob-3), transparent)" }} />

          <div className="space-y-8">
            {achievements.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.08}>
                <div className="relative pl-16 md:pl-20">
                  <div className="absolute left-3.5 md:left-5.5 top-6 w-6 h-6 rounded-full flex items-center justify-center z-10" style={{ backgroundColor: "var(--accent)" }}>
                    <svg className="w-3 h-3" style={{ color: "var(--bg-base)" }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>

                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="glass glass-hover rounded-2xl p-6 gradient-border"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-lg font-display" style={{ color: "var(--text-primary)" }}>
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono whitespace-nowrap px-3 py-1 rounded-full" style={{ background: "var(--tag-bg)", color: "var(--accent)" }}>
                        {item.date}
                      </span>
                    </div>

                    <p className="text-sm font-medium mb-2" style={{ color: "var(--accent)" }}>
                      {item.organization}
                    </p>

                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
