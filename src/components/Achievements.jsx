import { motion } from "framer-motion";
import { achievements } from "../data/achievements";
import { FaTrophy, FaMedal, FaChartLine, FaAward, FaCodeBranch } from "react-icons/fa";

const iconMap = { FaTrophy, FaMedal, FaChartLine, FaAward, FaCodeBranch };

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding bg-white dark:bg-dark-950">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Achievements
          </h2>
        </motion.div>

        <div className="mt-16 space-y-6">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 md:gap-6 p-6 rounded-xl border border-dark-100 dark:border-dark-800 hover:border-dark-300 dark:hover:border-dark-600 transition-colors bg-dark-50/50 dark:bg-dark-900/30"
              >
                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 flex items-center justify-center">
                  {Icon && <Icon className="text-dark-800 dark:text-dark-200" size={20} />}
                </div>

                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold font-inter text-dark-900 dark:text-white">
                      {item.title}
                    </h3>
                    <span className="text-xs font-semibold text-dark-500 dark:text-dark-400 bg-dark-100 dark:bg-dark-800 px-3 py-1 rounded-full w-max">
                      {item.year}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-dark-700 dark:text-dark-300 mb-2">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
