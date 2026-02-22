"use client";

import { motion } from "framer-motion";
import { FlaskConical, Atom } from "lucide-react";
import { useState } from "react";

const experiments = [
    { title: "Generative UI Engine", status: "Prototyping", desc: "AI-driven component generation on the fly based on user intent." },
    { title: "Web Neural Interface", status: "Concept", desc: "Using eye-tracking via webcam to navigate 3D DOM structures." },
    { title: "Zero Latency Data Layers", status: "Beta", desc: "Edge-based caching algorithms predicting user actions." },
];

export default function IdeasLabSection() {
    const [activeExp, setActiveExp] = useState<number | null>(null);

    return (
        <section id="lab" className="relative py-32 px-6 flex justify-center text-white bg-black/40 border-t border-b border-gray-900 overflow-hidden">
            <div className="container mx-auto max-w-6xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-3 decoration-pink-500 mb-4 justify-center">
                        <FlaskConical className="text-pink-500" />
                        <h3 className="text-xl md:text-2xl font-mono text-pink-500 tracking-wider uppercase">R&D Lab</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-4">
                        Conceptual <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-500">Experiments</span>
                    </h2>
                    <p className="text-gray-400 font-light max-w-2xl mx-auto">
                        Where theoretical ideas undergo synthesis. Unfinished, raw, and bleeding-edge concepts.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {experiments.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2, duration: 0.5 }}
                            onMouseEnter={() => setActiveExp(idx)}
                            onMouseLeave={() => setActiveExp(null)}
                            className="group relative bg-gray-900/60 p-8 rounded-3xl border border-gray-800 hover:border-pink-500/50 transition-all duration-500"
                        >
                            <div className="absolute top-4 right-4 text-pink-500/20 group-hover:text-pink-500/60 transition-colors animate-pulse">
                                <Atom size={40} className={activeExp === idx ? "animate-spin-slow" : ""} />
                            </div>

                            <div className="mt-8">
                                <span className={`inline-block px-3 py-1 text-xs font-mono rounded-full mb-4 border transition-colors ${activeExp === idx ? "bg-pink-500/20 text-pink-400 border-pink-500/30" : "bg-gray-800 text-gray-400 border-gray-700"
                                    }`}>
                                    {exp.status}
                                </span>
                                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-pink-400 transition-colors">{exp.title}</h3>
                                <p className="text-gray-400 font-light text-sm leading-relaxed">{exp.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Decorative Grid BG for Lab */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
        </section>
    );
}
