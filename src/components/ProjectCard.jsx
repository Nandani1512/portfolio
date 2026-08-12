import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group h-full"
    >
      <div className="glass-card h-full flex flex-col overflow-hidden hover:border-dark-400 dark:hover:border-dark-600 transition-all duration-300">
        
        {/* Header section */}
        <div className="p-6 border-b border-dark-100 dark:border-dark-800 bg-dark-50/50 dark:bg-dark-900/50">
          <div className="flex items-start justify-between mb-4">
            <span className="text-3xl bg-white dark:bg-dark-950 p-2 rounded-xl shadow-sm border border-dark-100 dark:border-dark-800">
              {project.icon}
            </span>
            {project.badge && (
              <span className="px-3 py-1 bg-dark-100 dark:bg-dark-800 rounded-full text-dark-600 dark:text-dark-300 text-xs font-semibold border border-dark-200 dark:border-dark-700">
                {project.badge}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold font-inter text-dark-900 dark:text-white">
            {project.title}
          </h3>
          <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">{project.subtitle}</p>
        </div>

        {/* Content section */}
        <div className="p-6 flex-grow flex flex-col">
          <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="mt-auto space-y-6">
            {/* Tech stack */}
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-dark-100 dark:border-dark-800">
              {project.github && project.github !== "#" && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-dark-200 dark:hover:bg-dark-700 transition-all"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <FaGithub size={18} />
                </a>
              )}
              {project.live && project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-dark-200 dark:hover:bg-dark-700 transition-all"
                  aria-label={`View ${project.title} live demo`}
                >
                  <FaExternalLinkAlt size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
