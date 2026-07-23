import { motion } from "framer-motion";
import ScrollReveal from "../components/ui/ScrollReveal";
import { blogPosts } from "../data/blog";

export default function Blog() {
  return (
    <section id="blog" className="section-padding px-5">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-3">
            From Learning to{" "}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="mb-14" style={{ color: "var(--text-secondary)" }}>
            Thoughts, tutorials, and reflections on my development journey
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-mauve to-blush rounded-full mb-16" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="glass glass-hover rounded-2xl p-6 gradient-border h-full flex flex-col group cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full" style={{ background: "var(--tag-bg)", color: "var(--accent)" }}>
                    {post.date}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>{post.readTime}</span>
                </div>

                <h3 className="font-semibold text-base mb-3 leading-snug font-display transition-colors" style={{ color: "var(--text-primary)" }}>
                  {post.title}
                </h3>

                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "var(--text-secondary)" }}>
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded font-mono"
                        style={{ background: "var(--tag-bg)", color: "var(--text-tertiary)", border: "1px solid var(--tag-border)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="text-sm font-medium group-hover:translate-x-1 transition-transform whitespace-nowrap ml-3" style={{ color: "var(--accent)" }}>
                    Read →
                  </span>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-12 text-center">
            <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
              More posts coming soon. Stay tuned for insights on AI, web development,
              and my learning journey.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
