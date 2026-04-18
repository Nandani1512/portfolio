import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaArrowUp } from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/Nandani1512", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/nandani-singh-6526472a5/", label: "LinkedIn" },
  { icon: FaEnvelope, href: "mailto:nandanik.ug23.ee@nitp.ac.in", label: "Email" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-dark-900 dark:bg-dark-950 text-white pt-16 pb-8">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500" />

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="text-2xl font-bold font-outfit mb-4 inline-block">
              <span className="gradient-text">&lt;NK /&gt;</span>
            </a>
            <p className="text-dark-400 text-sm leading-relaxed max-w-xs">
              B.Tech student at NIT Patna, passionate about building impactful
              web applications and solving complex problems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-dark-300 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-dark-300 mb-5">
              Connect
            </h4>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl bg-dark-800 hover:bg-primary-600 flex items-center justify-center text-dark-400 hover:text-white transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
            <p className="text-dark-500 text-xs">
              nandanik.ug23.ee@nitp.ac.in
              <br />
              nandanikumari413k@gmail.com
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm flex items-center gap-1.5">
            © {new Date().getFullYear()} Nandani Kumari. Built with{" "}
            <FaHeart className="text-rose-500" size={12} /> and React
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 text-sm text-dark-400 hover:text-primary-400 transition-colors"
          >
            Back to top <FaArrowUp size={12} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
