import { motion } from "framer-motion";
import ScrollReveal from "../components/ui/ScrollReveal";

const contactLinks = [
  { label: "GitHub", href: "https://github.com/Abhishek120507", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-kishore-tulimalli-16610b387", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
  { label: "Gmail", href: "mailto:abhishektulimalli@gmail.com", icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg> },
];

const inputStyle = {
  background: "var(--bg-input)",
  borderColor: "var(--border-color)",
  color: "var(--text-primary)",
};

export default function Contact() {
  return (
    <section id="contact" className="section-padding px-5" style={{ backgroundColor: "var(--bg-alt)" }}>
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-3">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="mb-14" style={{ color: "var(--text-secondary)" }}>Let's connect — I'd love to hear from you.</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-mauve to-blush rounded-full mb-16" />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-12 sm:mb-16">
          {contactLinks.map((link, i) => (
            <ScrollReveal key={link.label} delay={i * 0.1}>
              <motion.a href={link.href} target="_blank" rel="noopener noreferrer" whileHover={{ y: -5, scale: 1.03 }} transition={{ duration: 0.2 }} className="glass glass-hover rounded-2xl p-6 gradient-border flex flex-col items-center gap-4 text-center group">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300" style={{ background: "linear-gradient(135deg, rgba(189,141,139,0.2), rgba(228,197,195,0.3))", color: "var(--accent)" }}>{link.icon}</div>
                <div>
                  <p className="font-semibold font-display" style={{ color: "var(--text-primary)" }}>{link.label}</p>
                  <p className="text-xs mt-1 truncate max-w-[200px]" style={{ color: "var(--text-tertiary)" }}>
                    {link.href === "mailto:abhishektulimalli@gmail.com" ? "abhishektulimalli@gmail.com" : link.href.replace("https://", "").replace("www.", "").split("/")[0]}
                  </p>
                </div>
              </motion.a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="glass rounded-2xl p-5 sm:p-8 gradient-border">
            <h3 className="font-semibold text-xl font-display mb-2" style={{ color: "var(--text-primary)" }}>Send a Message</h3>
            <p className="text-sm mb-8" style={{ color: "var(--text-tertiary)" }}>Fill out the form below and I'll get back to you as soon as possible.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                const email = (form.elements.namedItem("email") as HTMLInputElement).value;
                const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
                window.open(`mailto:abhishektulimalli@gmail.com?subject=Portfolio Contact from ${name}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`, "_blank");
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>Name</label>
                  <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all" style={{ ...inputStyle, border: "1px solid var(--border-color)" }} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>Email</label>
                  <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all" style={{ ...inputStyle, border: "1px solid var(--border-color)" }} placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>Message</label>
                <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all resize-none" style={{ ...inputStyle, border: "1px solid var(--border-color)" }} placeholder="Your message..." />
              </div>
              <motion.button type="submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-glow relative px-8 py-3.5 rounded-xl font-semibold text-sm">
                <span className="relative z-10 text-white">Send Message</span>
              </motion.button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
