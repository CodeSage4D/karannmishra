"use client";

import { motion } from "framer-motion";
import { User, Cpu } from "lucide-react";

export default function AboutSection() {
    const steps = [
        { title: "Student Phase", desc: "Curiosity decoding the first bytes of logic in competitive programming." },
        { title: "Builder Phase", desc: "Architecting web solutions that scale with relentless performance." },
        { title: "Founder Level", desc: "Orchestrating AI/ML integrated platforms for the futuristic digital economy." }
    ];

    return (
        <section id="about" className="relative py-32 px-6 flex justify-center text-white bg-black/50">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Side: Story text */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col gap-6"
                >
                    <div className="inline-flex items-center gap-3 decoration-cyan-400">
                        <User className="text-cyan-400" />
                        <h3 className="text-xl md:text-2xl font-mono text-cyan-400 tracking-wider uppercase">Origin Story</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black">
                        Stepping Inside the <span className="text-gradient">Core Logic</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed font-light mt-4">
                        Hi, I’m <span className="text-white font-medium">Karan</span>. My journey transcends traditional lines of code.
                        I synthesize ideas into intelligent digital architectures. Whether optimizing robust backend systems
                        or designing immersive interfaces, I believe in creating solutions that feel less like software and more like a living network.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed font-light">
                        My stack isn't just tools; it’s an evolving ecosystem. Currently pushing boundaries in AI integrations, performance optimizations, and building next-generational web experiences that users can physically interact with.
                    </p>
                </motion.div>

                {/* Right Side: Timeline nodes */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative pl-8 md:pl-16 border-l-2 border-gray-800"
                >
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.3, duration: 0.6 }}
                            className="mb-12 relative group cursor-pointer"
                        >
                            {/* Particle glow on node */}
                            <div className="absolute -left-[45px] top-1 w-6 h-6 rounded-full bg-cyan-950 border border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.8)] flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:bg-cyan-400">
                                <Cpu className="w-3 h-3 text-cyan-100 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            {/* Line active state */}
                            <div className="absolute left-[-35px] top-7 w-[2px] h-[calc(100%+20px)] bg-gradient-to-b from-cyan-500 to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300" />

                            <h4 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 tracking-wide">
                                {step.title}
                            </h4>
                            <p className="text-gray-500 mt-2 font-light group-hover:text-gray-300 transition-colors duration-300">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
