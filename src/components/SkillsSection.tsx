"use client";

import { motion } from "framer-motion";
import { Network } from "lucide-react";
import { useState } from "react";

const skills = [
    { id: 1, name: "React / Next.js", level: "Expert", path: [1, 2, 3] },
    { id: 2, name: "TypeScript", level: "Expert", path: [2, 4] },
    { id: 3, name: "Tailwind CSS", level: "Expert", path: [3, 5] },
    { id: 4, name: "Three.js / GSAP", level: "Advanced", path: [4, 6] },
    { id: 5, name: "Node.js", level: "Expert", path: [5, 7] },
    { id: 6, name: "Database (PostgreSQL)", level: "Advanced", path: [6, 8] },
    { id: 7, name: "AI/ML Integration", level: "Advanced", path: [7, 8] },
    { id: 8, name: "Cloud & DevOps", level: "Advanced", path: [1, 8] }
];

export default function SkillsSection() {
    const [activeSkill, setActiveSkill] = useState<number | null>(null);

    return (
        <section id="skills" className="relative py-32 px-6 flex justify-center text-white min-h-screen">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-3 decoration-cyan-400 mb-4 justify-center">
                        <Network className="text-cyan-400" />
                        <h3 className="text-xl md:text-2xl font-mono text-cyan-400 tracking-wider uppercase">Neural Network mapped</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-4">
                        Skill Graph <span className="text-gray-500">Visualization</span>
                    </h2>
                    <p className="text-gray-400 font-light max-w-2xl mx-auto">
                        Hover over the nodes to activate the connection paths and reveal the technical toolkit.
                    </p>
                </motion.div>

                <div className="relative mt-20 w-full flex flex-wrap justify-center gap-6 gap-y-12">
                    {/* Visual connection lines placeholder: since actual svg lines between dynamic divs are tricky, we use visual glowing borders and hover states to simulate connections */}
                    {skills.map((skill, idx) => (
                        <motion.div
                            key={skill.id}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
                            onHoverStart={() => setActiveSkill(skill.id)}
                            onHoverEnd={() => setActiveSkill(null)}
                            className={`relative cursor-none p-6 md:p-8 rounded-full border-2 bg-gray-900/40 backdrop-blur-md flex flex-col items-center justify-center min-w-[160px] min-h-[160px] md:min-w-[180px] md:min-h-[180px] transition-all duration-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:scale-110 z-10
                ${activeSkill === skill.id || (activeSkill && skill.path.includes(activeSkill)) ? 'border-cyan-400 bg-cyan-900/30' : 'border-gray-800'}`}
                        >
                            <div className="text-center">
                                <span className={`block font-bold text-lg md:text-xl transition-colors ${activeSkill === skill.id || (activeSkill && skill.path.includes(activeSkill)) ? 'text-white' : 'text-gray-300'}`}>
                                    {skill.name}
                                </span>
                                <span className={`block text-xs md:text-sm mt-2 font-mono tracking-widest uppercase transition-colors ${activeSkill === skill.id || (activeSkill && skill.path.includes(activeSkill)) ? 'text-cyan-300' : 'text-gray-500'}`}>
                                    {skill.level}
                                </span>
                            </div>

                            {/* Active node core glow */}
                            <div className={`absolute w-full h-full rounded-full transition-opacity duration-500 ${activeSkill === skill.id ? 'opacity-100 bg-gradient-to-br from-cyan-500/10 to-purple-500/10' : 'opacity-0'}`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
