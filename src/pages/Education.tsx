import { motion } from "framer-motion";
import ScrollReveal from "../components/ui/ScrollReveal";
import { educationData } from "../data/education";

const iconMap = {
  school: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  ),
  college: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
  ),
};

export default function Education() {
  return (
    <section id="education" className="section-padding px-5">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-3">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="mb-14" style={{ color: "var(--text-secondary)" }}>My academic journey so far</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-mauve to-blush rounded-full mb-16" />
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px" style={{ background: "linear-gradient(to bottom, var(--accent), var(--blob-3), transparent)" }} />

          <div className="space-y-10">
            {educationData.map((entry, i) => (
              <ScrollReveal key={entry.id} delay={i * 0.1}>
                <div className="relative pl-16 md:pl-20">
                  <div className="absolute left-3 md:left-5 top-6 w-7 h-7 rounded-full flex items-center justify-center z-10" style={{ background: "linear-gradient(135deg, var(--accent), var(--text-secondary))" }}>
                    <div className="text-white scale-[0.5]">{iconMap[entry.type]}</div>
                  </div>

                  <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="glass glass-hover rounded-2xl p-6 gradient-border">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h3 className="font-semibold text-lg font-display" style={{ color: "var(--text-primary)" }}>{entry.institution}</h3>
                      <span className="text-xs font-mono whitespace-nowrap px-3 py-1 rounded-full" style={{ color: "var(--accent)", background: "var(--tag-bg)" }}>{entry.period}</span>
                    </div>
                    <p className="text-sm font-medium mb-3" style={{ color: "var(--accent)" }}>{entry.degree}</p>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>{entry.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {entry.highlights.map((h) => (
                        <span key={h} className="text-xs px-3 py-1.5 rounded-full" style={{ background: "var(--tag-bg)", color: "var(--text-secondary)", border: "1px solid var(--tag-border)" }}>{h}</span>
                      ))}
                    </div>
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
