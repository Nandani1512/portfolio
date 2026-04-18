import { motion } from "framer-motion";
import { education, certifications } from "../data/achievements";
import { FaGraduationCap, FaSchool, FaCertificate, FaJava } from "react-icons/fa";

const eduIconMap = { FaGraduationCap, FaSchool };
const certIconMap = { FaCertificate, FaJava };

export default function Education() {
  return (
    <section id="education" className="section-padding bg-dark-50/50 dark:bg-dark-900/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">
            My academic journey and continuous learning path
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xl font-bold font-outfit text-dark-900 dark:text-white mb-8 flex items-center gap-3"
            >
              <FaGraduationCap className="text-primary-500" size={24} />
              Education
            </motion.h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-300" />

              <div className="space-y-8">
                {education.map((item, i) => {
                  const Icon = eduIconMap[item.icon];
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.15 }}
                      className="relative flex gap-6"
                    >
                      {/* Timeline dot */}
                      <div
                        className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          item.current
                            ? "bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/30 animate-pulse-glow"
                            : "bg-white dark:bg-dark-800 border-2 border-primary-300 dark:border-primary-700"
                        }`}
                      >
                        {Icon && (
                          <Icon
                            className={item.current ? "text-white" : "text-primary-500"}
                            size={18}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className="glass-card p-5 flex-1">
                        <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                          <h4 className="text-base font-bold text-dark-900 dark:text-white">
                            {item.degree}
                          </h4>
                          {item.current && (
                            <span className="px-2.5 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-1">
                          {item.institute}
                        </p>
                        <div className="flex items-center justify-between text-xs text-dark-500 dark:text-dark-400">
                          <span className="font-semibold">{item.score}</span>
                          <span>{item.year}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xl font-bold font-outfit text-dark-900 dark:text-white mb-8 flex items-center gap-3"
            >
              <FaCertificate className="text-accent-500" size={24} />
              Certifications
            </motion.h3>

            <div className="space-y-6">
              {certifications.map((cert, i) => {
                const Icon = certIconMap[cert.icon];
                return (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    whileHover={{ x: 5 }}
                    className="glass-card p-5 flex items-center gap-5 group"
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}
                    >
                      {Icon && <Icon className="text-white" size={22} />}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-base font-bold text-dark-900 dark:text-white">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                        {cert.provider}
                      </p>
                      <p className="text-xs text-dark-400 dark:text-dark-500 mt-1">
                        {cert.date}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Extra motivational card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-200/50 dark:border-primary-800/50"
            >
              <p className="text-sm text-dark-600 dark:text-dark-300 italic leading-relaxed">
                "Continuously learning and growing — always on the lookout for
                new certifications and courses to expand my skill set." 🚀
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
