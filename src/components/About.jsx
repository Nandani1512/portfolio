import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FaCode, FaTrophy, FaProjectDiagram, FaDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function AnimatedCounter({ target, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  { icon: FaCode, value: 500, suffix: "+", label: "DSA Problems", color: "text-accent-500" },
  { icon: SiLeetcode, value: 1700, suffix: "", label: "LeetCode Rating", color: "text-gold-500" },
  { icon: FaProjectDiagram, value: 3, suffix: "", label: "Major Projects", color: "text-primary-500" },
  { icon: FaTrophy, value: 2, suffix: "", label: "Tech Fest Awards", color: "text-rose-500" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-dark-50/50 dark:bg-dark-900/50">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Getting to know the developer behind the code
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Avatar / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-72 md:h-72 rounded-3xl overflow-hidden border-4 border-primary-500/30 shadow-2xl shadow-primary-500/20">
                <div className="w-full h-full bg-gradient-to-br from-primary-400 via-accent-400 to-primary-600 flex items-center justify-center">
                  <span className="text-7xl md:text-8xl font-bold font-outfit text-white/90">NK</span>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent-500/20 rounded-2xl rotate-12 blur-sm" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-500/20 rounded-2xl -rotate-12 blur-sm" />
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-gold-500 rounded-full animate-pulse" />
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold font-outfit text-dark-900 dark:text-white">
              Full-Stack Developer &{" "}
              <span className="gradient-text">Problem Solver</span>
            </h3>
            <div className="space-y-4 text-dark-600 dark:text-dark-300 leading-relaxed">
              <p>
                I'm <strong className="text-dark-800 dark:text-white">Nandani Kumari</strong>, a B.Tech student in 
                Electrical Engineering at <strong className="text-dark-800 dark:text-white">NIT Patna</strong>, 
                passionate about building full-stack web applications that make a real difference.
              </p>
              <p>
                My work focuses on creating impactful solutions — from women's safety platforms to 
                system monitoring tools. I combine strong fundamentals in Data Structures & 
                Algorithms with modern web technologies like React.js, Node.js, and MongoDB.
              </p>
              <p>
                When I'm not coding, you'll find me solving DSA problems on LeetCode, exploring 
                new technologies, or brainstorming the next project idea that can create positive impact.
              </p>
            </div>

            {/* Resume button */}
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 btn-primary"
            >
              <FaDownload size={14} />
              Download Resume
            </motion.a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 text-center group"
            >
              <stat.icon
                className={`mx-auto mb-3 ${stat.color} group-hover:scale-110 transition-transform`}
                size={28}
              />
              <div className="text-3xl md:text-4xl font-bold font-outfit text-dark-900 dark:text-white mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-dark-500 dark:text-dark-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
