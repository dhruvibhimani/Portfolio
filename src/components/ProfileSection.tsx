import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProfileSection() {
  return (
    <section
      id="profile"
      className="min-h-screen scroll-mt-24 flex items-center justify-center px-6 py-20 bg-black"
    >
      <div className="max-w-4xl w-full">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden ring-4 ring-blue-500 ring-offset-4 ring-offset-black">
              <ImageWithFallback
                src="/Untitled.jpg"
                alt="Dhruvi Bhimani portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h2 className="text-4xl font-bold mb-4 text-white">Hello, I'm Dhruvi Bhimani</h2>
            <p className="text-xl text-blue-400 mb-4">AI Engineer</p>
            <p className="text-gray-300 leading-relaxed">
              AI Engineer with hands-on experience building LLM-powered applications, RAG pipelines,
              and agentic AI systems. Familiar with backend concepts and integrating AI-powered
              services into scalable applications.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-3">
              <a
                className="inline-flex items-center justify-center rounded-md bg-blue-500 px-5 py-2.5 text-white font-medium hover:bg-blue-400 transition-colors w-full sm:w-auto"
                href="/Dhruvi_Bhimani_Resume.pdf"
              >
                View Resume PDF
              </a>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md bg-gray-900 border border-gray-800 px-5 py-2.5 text-gray-200 hover:border-blue-500 hover:text-white transition-colors w-full sm:w-auto"
                onClick={() => {
                  const el = document.getElementById('contact');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Contact Me
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
