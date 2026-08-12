import { motion } from "framer-motion";
import { FaArrowDown, FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-dark-950"
    >
      {/* Minimal grid background */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold font-inter text-dark-900 dark:text-white mb-6 tracking-tight"
        >
          Nandani Kumari
        </motion.h1>

        {/* Short introduction */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-lg sm:text-xl md:text-2xl text-dark-600 dark:text-dark-300 font-light max-w-2xl mx-auto leading-relaxed"
        >
          Software Engineering student at NIT Patna and Full-Stack Developer. Passionate about building practical products, solving algorithmic challenges, and developing scalable software solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 mb-12"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary"
          >
            View Projects
          </a>
          <a
            href="/Nandani_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex items-center gap-2"
          >
            <FaDownload size={14} />
            Download Resume
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex items-center justify-center gap-5"
        >
          {[
            { icon: FaGithub, href: "https://github.com/Nandani1512", label: "GitHub" },
            { icon: FaLinkedin, href: "https://www.linkedin.com/in/nandani-singh-6526472a5/", label: "LinkedIn" },
            { icon: HiOutlineMail, href: "mailto:nandanik.ug23.ee@nitp.ac.in", label: "Email" },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-dark-50 dark:bg-dark-900 border border-dark-100 dark:border-dark-800 text-dark-600 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white transition-all"
              aria-label={social.label}
            >
              <social.icon size={22} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-dark-400 dark:text-dark-600"
        >
          <FaArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
