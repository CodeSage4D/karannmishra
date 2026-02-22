"use client";

import { motion } from "framer-motion";
import { ChevronDown, BrainCircuit } from "lucide-react";
import { useEffect, useState } from "react";

export default function HeroSection() {
    const [displayText, setDisplayText] = useState("");
    const fullText = "Architecting the intelligent web.";
    const [typingIndex, setTypingIndex] = useState(0);

    useEffect(() => {
        if (typingIndex < fullText.length) {
            const timeout = setTimeout(() => {
                setDisplayText((prev) => prev + fullText[typingIndex]);
                setTypingIndex((prev) => prev + 1);
            }, 50); // fast typing speed
            return () => clearTimeout(timeout);
        }
    }, [typingIndex, fullText]);

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background radial gradient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-cyan-600/15 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-8"
                >
                    <div className="inline-flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 shadow-[0_0_20px_rgba(6,182,212,0.3)] shrink-0">
                        <BrainCircuit className="w-12 h-12 text-cyan-400" />
                    </div>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight text-white"
                >
                    KARAN <span className="text-gradient">MISHRA</span>
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-xl md:text-3xl font-light text-gray-300 h-10 md:h-12 mb-10 flex items-center justify-center"
                >
                    <span className="font-mono text-cyan-400 mr-2">{'>'}</span>
                    {displayText}
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="w-3 h-8 bg-cyan-400 ml-1 inline-block"
                    />
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="flex flex-col sm:flex-row items-center gap-6"
                >
                    <a
                        href="#projects"
                        className="group relative px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105"
                    >
                        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">View Neural Network</span>
                    </a>
                    <a
                        href="#contact"
                        className="group px-8 py-4 bg-transparent border border-gray-700 hover:border-cyan-500 text-gray-300 hover:text-cyan-400 font-medium rounded-full transition-all flex items-center gap-2 hover:bg-gray-900/50"
                    >
                        Initialize Contact <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 cursor-none"
            >
                <ChevronDown className="w-8 h-8 opacity-50 hover:opacity-100 transition-opacity hover:text-cyan-400" />
            </motion.div>

        </section>
    );
}
