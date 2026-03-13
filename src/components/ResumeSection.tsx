import { Award, Briefcase, Code2, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export function ResumeSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="resume" className="min-h-screen scroll-mt-24 px-6 py-20 bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-12 text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Resume
        </motion.h2>

        <motion.div
          className="mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="flex items-center gap-3 mb-6" variants={itemVariants}>
            <Briefcase className="w-6 h-6 text-blue-400" />
            <h3 className="text-2xl font-semibold text-white">Experience</h3>
          </motion.div>
          <div className="space-y-6">
            <motion.div
              className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800 hover:border-blue-500 transition-colors"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="text-xl font-semibold text-white">AI Engineer Intern</h4>
              <p className="text-gray-400 mb-2">Productsquads Technolabs LLP | Nov 2025 - Present</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                <li>
                  Completed training on advanced LLMs and agentic AI: prompt engineering, RAG,
                  embeddings, and MCP-based tool integration.
                </li>
                <li>
                  Built a RAG assistant achieving 85% grounded response accuracy through optimized
                  retrieval strategies.
                </li>
                <li>
                  Developed an OCR-based document processing agent with metadata structuring and
                  helped deploy AI services, automating ~80% of manual extraction.
                </li>
              </ul>
            </motion.div>
            <motion.div
              className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800 hover:border-blue-500 transition-colors"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="text-xl font-semibold text-white">Software Development Intern</h4>
              <p className="text-gray-400 mb-2">Arccus Incorporation | Jun 2025 - Jul 2025</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                <li>Developed and tested mobile application features using React Native and Expo.</li>
                <li>Improved usability by optimizing UI interactions.</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="flex items-center gap-3 mb-6" variants={itemVariants}>
            <Code2 className="w-6 h-6 text-blue-400" />
            <h3 className="text-2xl font-semibold text-white">Projects</h3>
          </motion.div>
          <div className="space-y-6">
            <motion.div
              className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800 hover:border-blue-500 transition-colors"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h4 className="text-xl font-semibold text-white">
                  Burnout and Health Intelligence Agent
                </h4>
                <p className="text-gray-400 text-sm">Feb 2026 - Present</p>
              </div>
              <p className="text-gray-400 mt-1">Burnout_agent</p>
              <p className="text-gray-300 mt-3">
                Python, LangChain, LLMs, NLP, RAG, Vector Databases
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mt-3">
                <li>
                  Developed a memory-aware AI agent analyzing sleep, workload, and fatigue through
                  conversational NLP interaction.
                </li>
                <li>
                  Implemented agentic reasoning with contextual retrieval and semantic memory
                  integration.
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800 hover:border-blue-500 transition-colors"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h4 className="text-xl font-semibold text-white">AI-Powered Math Learning Platform</h4>
                <p className="text-gray-400 text-sm">Mar 2026 - Present</p>
              </div>
              <p className="text-gray-400 mt-1">Math-Mentor</p>
              <p className="text-gray-300 mt-3">
                Python, LangChain, LangGraph, Streamlit, PaddleOCR, Groq LLM API
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mt-3">
                <li>
                  Engineered a multimodal system that solves and explains JEE-level math problems
                  from text, images (OCR), and audio using a LangGraph-based agentic pipeline.
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800 hover:border-blue-500 transition-colors"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h4 className="text-xl font-semibold text-white">ReadOra</h4>
                <p className="text-gray-400 text-sm">Sep 2025</p>
              </div>
              <p className="text-gray-400 mt-1">Readora</p>
              <p className="text-gray-300 mt-3">
                Java, Spring Boot, Spring Security, MongoDB, React.js, REST APIs, LangChain, RAG
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mt-3">
                <li>
                  Designed a full-stack book recommendation platform using modular RESTful
                  architecture.
                </li>
                <li>
                  Built an AI-powered recommendation agent with a RAG pipeline to retrieve similar
                  books, summarize reviews, and generate personalized recommendations.
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="flex items-center gap-3 mb-6" variants={itemVariants}>
            <GraduationCap className="w-6 h-6 text-blue-400" />
            <h3 className="text-2xl font-semibold text-white">Education</h3>
          </motion.div>
          <motion.div
            className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800 hover:border-blue-500 transition-colors"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <h4 className="text-xl font-semibold text-white">
              B.Tech in Information and Communication Technology
            </h4>
            <p className="text-gray-400 mb-2">Adani University | 2022 - Present</p>
            <p className="text-gray-300">Ahmedabad, India | CGPA: 8.4</p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="flex items-center gap-3 mb-6" variants={itemVariants}>
            <Award className="w-6 h-6 text-blue-400" />
            <h3 className="text-2xl font-semibold text-white">Skills</h3>
          </motion.div>
          <motion.div className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800" variants={itemVariants}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <h5 className="font-semibold mb-2 text-white">Programming</h5>
                <ul className="text-gray-300 space-y-1">
                  <li>C</li>
                  <li>Java</li>
                  <li>Python</li>
                  <li>SQL</li>
                  <li>JavaScript</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2 text-white">AI / GenAI</h5>
                <ul className="text-gray-300 space-y-1">
                  <li>RAG</li>
                  <li>MCP</li>
                  <li>LangChain</li>
                  <li>Langfuse</li>
                  <li>Vector Databases</li>
                  <li>Hugging Face</li>
                  <li>DSPy</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2 text-white">Frameworks</h5>
                <ul className="text-gray-300 space-y-1">
                  <li>Spring Boot</li>
                  <li>Spring Security</li>
                  <li>FastAPI</li>
                  <li>Scikit-learn</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2 text-white">Machine Learning</h5>
                <ul className="text-gray-300 space-y-1">
                  <li>Data preprocessing</li>
                  <li>Model training</li>
                  <li>Evaluation</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2 text-white">Tools</h5>
                <ul className="text-gray-300 space-y-1">
                  <li>Git</li>
                  <li>Jira</li>
                  <li>Docker</li>
                  <li>Postman</li>
                  <li>IntelliJ IDEA</li>
                  <li>Claude Code</li>
                  <li>Codex</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
