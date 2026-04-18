import { motion } from "framer-motion";
import { achievements } from "../data/achievements";
import { FaTrophy, FaMedal, FaChartLine } from "react-icons/fa";

const iconMap = { FaTrophy, FaMedal, FaChartLine };

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle">
            Milestones and recognitions along my journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative glass-card overflow-hidden group"
              >
                {/* Gradient top bar */}
                <div className={`h-1.5 bg-gradient-to-r ${item.color}`} />

                <div className="p-6 md:p-8">
                  {/* Icon + Year */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}
                    >
                      {Icon && <Icon className="text-white" size={24} />}
                    </div>
                    <span className="px-3 py-1 bg-dark-100 dark:bg-dark-700/50 rounded-full text-xs font-bold text-dark-500 dark:text-dark-400">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-outfit text-dark-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Hover glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${item.color} transition-opacity duration-500`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
