import { motion } from "framer-motion";
import { useState } from "react";
import { skillCategories } from "../data/skills";
import {
  FaCode,
  FaGlobe,
  FaDatabase,
  FaBrain,
  FaUsers,
} from "react-icons/fa";

const iconMap = {
  FaCode,
  FaGlobe,
  FaDatabase,
  FaBrain,
  FaUsers,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("languages");

  const activeCategory = skillCategories.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="section-padding bg-dark-50/50 dark:bg-dark-900/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            Technologies and competencies I've developed through projects and practice
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12"
        >
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon];
            return (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 md:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeTab === cat.id
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25"
                    : "bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-700"
                }`}
              >
                {Icon && <Icon size={14} />}
                {cat.label}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Display */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card p-6 md:p-8"
        >
          <div className="space-y-6">
            {activeCategory?.skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-dark-800 dark:text-dark-200">
                    {skill.name}
                  </span>
                  <span className="text-xs font-bold text-primary-600 dark:text-primary-400">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-3 bg-dark-200/50 dark:bg-dark-700/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[gradient_3s_ease_infinite] bg-300%" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
