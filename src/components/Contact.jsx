import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  const contactLinks = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: "nandanik.ug23.ee@nitp.ac.in",
      href: "mailto:nandanik.ug23.ee@nitp.ac.in",
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/nandani-singh-6526472a5",
      href: "https://www.linkedin.com/in/nandani-singh-6526472a5/",
    },
    {
      icon: FaGithub,
      label: "GitHub",
      value: "github.com/Nandani1512",
      href: "https://github.com/Nandani1512",
    },
  ];

  return (
    <section id="contact" className="section-padding bg-dark-50/30 dark:bg-dark-900/30 border-t border-dark-100 dark:border-dark-800">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Get In Touch
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto mb-12 text-lg">
            I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 flex flex-col items-center gap-4 group hover:border-dark-400 dark:hover:border-dark-600"
            >
              <div className="w-12 h-12 rounded-full bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-800 dark:text-dark-200 group-hover:bg-dark-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-dark-900 transition-colors">
                <link.icon size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold font-inter text-dark-900 dark:text-white mb-1">
                  {link.label}
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <a
            href="mailto:nandanik.ug23.ee@nitp.ac.in"
            className="btn-primary inline-flex"
          >
            Say Hello
          </a>
        </motion.div>
      </div>
    </section>
  );
}
