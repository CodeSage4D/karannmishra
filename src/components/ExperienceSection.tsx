"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function ExperienceSection() {
    const experiences = [
        {
            role: "Lead Solution Architect",
            company: "Aurxon",
            period: "2024 - Present",
            description: "Directing the digital transformation and core architectural design of multiple high-scale web platforms.",
        },
        {
            role: "Senior Full Stack Dev",
            company: "TechNexus Innovators",
            period: "2022 - 2024",
            description: "Spearheaded microservices transition yielding a 40% performance boost. Integrated advanced AI edge models.",
        },
        {
            role: "Creative Technologist",
            company: "Freelance / Founder",
            period: "2020 - 2022",
            description: "Designed award-winning immersive UI experiences bridging physical hardware concepts with web interfaces.",
        }
    ];

    return (
        <section id="experience" className="relative py-32 px-6 flex justify-center text-white min-h-screen">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                >
                    <div className="inline-flex items-center gap-3 decoration-purple-400 mb-4 justify-center">
                        <Briefcase className="text-purple-400" />
                        <h3 className="text-xl md:text-2xl font-mono text-purple-400 tracking-wider uppercase">Career Telemetry</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-4">
                        Professional <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-500">Timeline</span>
                    </h2>
                </motion.div>

                <div className="relative">
                    {/* Timeline center line */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-gray-800 rounded-full hidden md:block" />

                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: idx * 0.2, duration: 0.6 }}
                            className={`relative flex flex-col md:flex-row items-center justify-between mb-16 last:mb-0
                    ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} group`}
                        >
                            {/* Glowing node point */}
                            <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gray-950 border-4 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.5)] z-10 hidden md:block transition-transform duration-500 group-hover:scale-125" />

                            {/* Content Box */}
                            <div className="w-full md:w-[45%] bg-gray-900/40 p-8 rounded-3xl border border-gray-800 backdrop-blur-md hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden">
                                {/* Ambient hover glow inside card */}
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:to-cyan-500/10 transition-colors duration-500 pointer-events-none" />

                                <span className="text-purple-400 font-mono text-xs uppercase tracking-widest block mb-2">{exp.period}</span>
                                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">{exp.role}</h3>
                                <h4 className="text-lg text-gray-400 mb-4">{exp.company}</h4>
                                <p className="text-gray-500 font-light leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
