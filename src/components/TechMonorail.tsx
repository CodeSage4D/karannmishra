"use client";

import { motion } from "framer-motion";

const technologies = [
    "Python", "PyTorch", "TensorFlow", "Django", "Next.js", "React",
    "TypeScript", "Tailwind CSS", "PostgreSQL", "FinBERT", "MiniLM",
    "GPT", "OpenAI", "REST APIs", "C++", "Java", "NumPy", "Pandas",
    "Scikit-Learn", "BeautifulSoup4", "Streamlit", "MLflow", "Regex", "SQL",
];

export default function TechMonorail() {
    return (
        <div className="relative w-full py-10 overflow-hidden bg-black/60 border-y border-gray-900/50 flex flex-col items-center justify-center">
            {/* Edge Gradients for fading effect */}
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

            <h3 className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-6 text-center">
                System Core Languages & Frameworks
            </h3>

            <div className="flex w-full overflow-hidden">
                <motion.div
                    className="flex whitespace-nowrap gap-8 pr-8"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        ease: "linear",
                        duration: 20,
                        repeat: Infinity,
                    }}
                >
                    {/* Duplicate the array to create a seamless infinite loop */}
                    {[...technologies, ...technologies].map((tech, i) => (
                        <div
                            key={i}
                            className="px-6 py-3 bg-gray-900/50 border border-gray-800/80 rounded-full text-gray-400 font-mono text-sm tracking-widest uppercase hover:text-cyan-400 hover:border-cyan-500/50 transition-colors flex-shrink-0 cursor-none"
                        >
                            {tech}
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
