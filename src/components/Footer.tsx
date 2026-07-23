import { scrollToSection } from "../utils/scroll";

const quickLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
  { id: "education", label: "Education" },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border-color)", backgroundColor: "var(--bg-alt)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <button
              onClick={() => scrollToSection("hero")}
              className="text-2xl font-bold font-display"
            >
              <span className="gradient-text">Abhishek</span>
              <span style={{ color: "var(--text-secondary)" }}> K.</span>
            </button>
            <p className="mt-4 text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-secondary)" }}>
              AI & Data Science student passionate about building intelligent,
              human-centered applications.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 font-display text-sm uppercase tracking-wider" style={{ color: "var(--text-primary)" }}>
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-sm text-left transition-colors"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 font-display text-sm uppercase tracking-wider" style={{ color: "var(--text-primary)" }}>
              Connect
            </h3>
            <div className="flex flex-col gap-3">
              <a href="https://github.com/Abhishek120507" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors" style={{ color: "var(--text-secondary)" }}>GitHub</a>
              <a href="https://www.linkedin.com/in/abhishek-kishore-tulimalli-16610b387" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors" style={{ color: "var(--text-secondary)" }}>LinkedIn</a>
              <a href="mailto:abhishektulimalli@gmail.com" className="text-sm transition-colors" style={{ color: "var(--text-secondary)" }}>abhishektulimalli@gmail.com</a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 text-center text-xs font-mono" style={{ borderTop: "1px solid var(--border-color)", color: "var(--text-tertiary)" }}>
          &copy; {new Date().getFullYear()} Abhishek Kishore Tulimalli. Built with React & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
