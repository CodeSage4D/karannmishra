"use client";

import { motion } from "framer-motion";
import { Terminal, Send, Mail } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
    const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('sending');
        setTimeout(() => {
            setFormState('success');
            // Reset after some time
            setTimeout(() => setFormState('idle'), 5000);
        }, 2000); // Simulate network
    };

    return (
        <section id="contact" className="relative py-32 px-6 flex justify-center text-white min-h-screen items-center">
            <div className="container mx-auto max-w-4xl grid md:grid-cols-2 gap-16 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-3 decoration-cyan-400 mb-6">
                        <Terminal className="text-cyan-400" />
                        <h3 className="text-xl md:text-2xl font-mono text-cyan-400 tracking-wider uppercase">Open Channel</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-6">
                        Initialize <span className="text-gradient">Connection</span>
                    </h2>
                    <p className="text-gray-400 font-light mb-8 max-w-md text-lg leading-relaxed">
                        I am currently open to new opportunities, collaborations, and discussions on futuristic web architectures or founder-level engineering.
                    </p>

                    <div className="flex items-center gap-4 text-gray-300">
                        <Mail className="text-cyan-400 w-6 h-6" />
                        <a href="mailto:hello@karan.dev" className="hover:text-cyan-400 font-mono text-lg transition-colors cursor-none">hello@karan.dev</a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <form onSubmit={handleSend} className="bg-gray-950/60 p-8 rounded-3xl border border-gray-800 backdrop-blur-md shadow-2xl relative overflow-hidden group">
                        {/* Ambient glow in form */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/10 rounded-full blur-[80px] -z-10 group-hover:bg-cyan-500/20 transition-colors duration-700" />

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-mono">Payload Name</label>
                                <input type="text" required className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-light cursor-none" placeholder="Your name" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-mono">Return Address</label>
                                <input type="email" required className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-light cursor-none" placeholder="Your email" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-mono">Message Data</label>
                                <textarea required rows={4} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-light resize-none cursor-none" placeholder="Describe the mission..." />
                            </div>

                            <button
                                type="submit"
                                disabled={formState !== 'idle'}
                                className={`w-full relative overflow-hidden flex items-center justify-center gap-2 py-4 rounded-lg font-bold tracking-wider uppercase transition-all duration-300
                       ${formState === 'idle' ? 'bg-cyan-950 text-cyan-400 border border-cyan-800 hover:bg-cyan-900 hover:border-cyan-400 cursor-none' :
                                        formState === 'sending' ? 'bg-gray-800 text-gray-400 border border-gray-700' :
                                            'bg-green-950 text-green-400 border border-green-800'}`}
                            >
                                {formState === 'idle' && <>Transmit <Send className="w-4 h-4" /></>}
                                {formState === 'sending' && <>Encrypting...</>}
                                {formState === 'success' && <>Data Transmitted Successfully</>}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>

            {/* Footer minimal text */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-xs text-gray-600 font-mono tracking-widest">
                © {new Date().getFullYear()} KARAN MISHRA. ALL SYSTEMS NOMINAL.
            </div>
        </section>
    );
}
