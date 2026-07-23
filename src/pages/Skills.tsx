import { motion } from "framer-motion";
import ScrollReveal from "../components/ui/ScrollReveal";
import { skillCategories } from "../data/skills";

function getLevelLabel(level: number) {
  if (level >= 80) return { text: "Strong", color: "var(--accent)" };
  if (level >= 60) return { text: "Intermediate", color: "var(--text-secondary)" };
  return { text: "Learning", color: "var(--text-tertiary)" };
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding px-5" style={{ backgroundColor: "var(--bg-alt)" }}>
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-3">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="mb-14" style={{ color: "var(--text-secondary)" }}>Technologies and tools I work with</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-mauve to-blush rounded-full mb-16" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {skillCategories.map((cat, catIndex) => (
            <ScrollReveal key={cat.category} delay={catIndex * 0.08}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="glass glass-hover rounded-2xl p-6 gradient-border h-full"
              >
                <h3 className="font-semibold text-lg mb-6 font-display flex items-center gap-3" style={{ color: "var(--text-primary)" }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                  {cat.category}
                </h3>

                <div className="space-y-4">
                  {cat.skills.map((skill, i) => {
                    const level = getLevelLabel(skill.level);
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.04 + catIndex * 0.08 }}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                            {skill.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: level.color }}>
                              {level.text}
                            </span>
                            <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)" }}>
                              {skill.level}%
                            </span>
                          </div>
                        </div>
                        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-input)" }}>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1.2,
                              delay: i * 0.04 + catIndex * 0.08,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            className="h-full rounded-full"
                            style={{
                              background: "linear-gradient(90deg, #BD8D8B, #E4C5C3)",
                            }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold font-display mb-4" style={{ color: "var(--text-primary)" }}>
              Always <span className="gradient-text">Learning</span>
            </h3>
            <p className="max-w-xl mx-auto mb-6" style={{ color: "var(--text-secondary)" }}>
              Technology evolves fast, and so do I. Currently exploring cloud computing,
              system design, and deeper AI/ML concepts.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {["Next.js", "TypeScript", "AWS", "System Design", "Deep Learning", "PostgreSQL"].map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 glass rounded-full text-sm cursor-default"
                  style={{ color: "var(--accent)", borderColor: "var(--tag-border)" }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
