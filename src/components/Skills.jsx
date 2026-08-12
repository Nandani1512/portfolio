import { motion } from "framer-motion";
import { skillCategories } from "../data/skills";
import {
  FaCode,
  FaGlobe,
  FaDatabase,
  FaBrain,
  FaUsers,
  FaServer,
  FaTools
} from "react-icons/fa";

const iconMap = {
  FaCode,
  FaGlobe,
  FaDatabase,
  FaBrain,
  FaUsers,
  FaServer,
  FaTools
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-dark-50/50 dark:bg-dark-950 border-y border-dark-100 dark:border-dark-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Skills & Expertise
          </h2>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 md:p-8 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-6 border-b border-dark-200 dark:border-dark-800 pb-4">
                  {Icon && <Icon className="text-dark-800 dark:text-dark-200" size={24} />}
                  <h3 className="text-xl font-bold font-inter text-dark-900 dark:text-white">
                    {cat.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="tech-badge"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
