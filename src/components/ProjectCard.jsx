import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group"
    >
      <div className="glass-card overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500">
        {/* Gradient header */}
        <div
          className={`relative h-48 bg-gradient-to-br ${project.color} p-6 flex flex-col justify-between overflow-hidden`}
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 flex items-start justify-between">
            <span className="text-4xl">{project.icon}</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-semibold">
              {project.category}
            </span>
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold font-outfit text-white">
              {project.title}
            </h3>
            <p className="text-white/80 text-sm mt-1">{project.subtitle}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Badge + Date */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-gold-400/20 to-gold-500/20 text-gold-600 dark:text-gold-400 text-xs font-bold rounded-full border border-gold-400/30">
              {project.badge}
            </span>
            <span className="text-xs text-dark-400 dark:text-dark-500 font-medium">
              {project.date}
            </span>
          </div>

          {/* Description */}
          <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>

          {/* Expandable features */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 border-t border-dark-200/50 dark:border-dark-700/50">
                  <h4 className="text-sm font-semibold text-dark-800 dark:text-dark-200 mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-2 text-sm text-dark-600 dark:text-dark-300"
                      >
                        <span className="text-primary-500 mt-0.5">▹</span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-3">
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-xl bg-dark-100 dark:bg-dark-700/50 text-dark-600 dark:text-dark-300 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-all"
                aria-label={`View ${project.title} on GitHub`}
              >
                <FaGithub size={18} />
              </motion.a>
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-xl bg-dark-100 dark:bg-dark-700/50 text-dark-600 dark:text-dark-300 hover:text-accent-500 dark:hover:text-accent-400 hover:bg-accent-100 dark:hover:bg-accent-900/30 transition-all"
                aria-label={`View ${project.title} live demo`}
              >
                <FaExternalLinkAlt size={16} />
              </motion.a>
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            >
              {expanded ? (
                <>
                  Less <FaChevronUp size={10} />
                </>
              ) : (
                <>
                  More Details <FaChevronDown size={10} />
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
