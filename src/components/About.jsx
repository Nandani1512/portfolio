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
    <section id="about" className="section-padding bg-dark-50/30 dark:bg-dark-900/30 border-y border-dark-100 dark:border-dark-800">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            About Me
          </h2>
        </motion.div>

        <div className="mt-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6 text-lg text-dark-600 dark:text-dark-300 leading-relaxed max-w-3xl mx-auto"
          >
            <p>
              I am <strong className="text-dark-900 dark:text-white font-medium">Nandani Kumari</strong>, a B.Tech student in 
              Electrical Engineering at <strong className="text-dark-900 dark:text-white font-medium">NIT Patna</strong>. 
              My journey in tech is driven by a passion for building practical, scalable, and user-centric software solutions.
            </p>
            <p>
              With strong fundamentals in Data Structures & Algorithms, I specialize in full-stack web development using modern technologies like React, Node.js, and TypeScript. Whether it's architecting a real-time women's safety platform or developing desktop resource monitors, I enjoy tackling complex problems and turning ideas into impactful products.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, i) => (
              <div key={stat.label} className="p-6 rounded-xl bg-white dark:bg-dark-950 border border-dark-200 dark:border-dark-800">
                <stat.icon className={`mx-auto mb-3 text-dark-800 dark:text-dark-200`} size={24} />
                <div className="text-3xl font-bold font-inter text-dark-900 dark:text-white mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-dark-500 dark:text-dark-400 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
