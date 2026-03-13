import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export function ContactSection() {
  return (
    <section id="contact" className="min-h-screen scroll-mt-24 px-6 py-20 bg-black">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-12 text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Contact
        </motion.h2>

        <div className="grid gap-8">
          <motion.div
            className="bg-gray-950 border border-gray-800 rounded-lg p-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gray-300 leading-relaxed mb-6">
              Want to work together or just say hi? Reach out and I'll get back to you.
            </p>

            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 mt-0.5" />
                <a className="hover:text-blue-400 transition-colors" href="mailto:dhruvibhimani22@gmail.com">
                  dhruvibhimani22@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 mt-0.5" />
                <a className="hover:text-blue-400 transition-colors" href="tel:+917051615272">
                  +91 70516 15272
                </a>
              </li>
            </ul>

            <div className="mt-8 flex gap-3">
              <a
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gray-900 border border-gray-800 text-gray-200 hover:border-blue-500 hover:text-white transition-colors"
                href="https://github.com/dhruvibhimani"
                target="_blank"
                rel="noreferrer"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gray-900 border border-gray-800 text-gray-200 hover:border-blue-500 hover:text-white transition-colors"
                href="https://www.linkedin.com/in/dhruvibhimani/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-400 transition-colors"
                href="/Dhruvi_Bhimani_Resume.pdf"
              >
                Resume PDF
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
