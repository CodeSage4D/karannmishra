"use client";

import { motion } from "framer-motion";
import { FileText, Award, GraduationCap, Code2, Database, Brain } from "lucide-react";

export default function ResumeSection() {
    return (
        <section id="resume" className="relative py-32 px-6 flex justify-center text-white bg-black/80">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-3 decoration-cyan-400 mb-4 justify-center">
                        <FileText className="text-cyan-400" />
                        <h3 className="text-xl md:text-2xl font-mono text-cyan-400 tracking-wider uppercase">Data Profile</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-4">
                        Interactive <span className="text-gradient">Resume</span>
                    </h2>
                    <p className="text-gray-400 font-light max-w-3xl mx-auto">
                        NLP & Machine Learning Engineer specializing in financial text analysis, transformer-based models, and building highly scalable intelligent systems.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Summary & Ed */}
                    <div className="lg:col-span-1 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800"
                        >
                            <div className="flex items-center gap-2 mb-6">
                                <Award className="text-cyan-400" />
                                <h3 className="text-xl font-bold uppercase tracking-widest text-white">Summary</h3>
                            </div>
                            <p className="text-gray-400 font-light leading-relaxed text-sm">
                                Hands-on experience in financial text analysis and SEC filings processing.
                                Familiar with transformer-based models <strong>(FinBERT, MiniLM, GPT)</strong> for NLP tasks.
                                Strong foundation in applied ML, structured text processing, and building quantitative workflows.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} delay={0.2}
                            className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800"
                        >
                            <div className="flex items-center gap-2 mb-6">
                                <GraduationCap className="text-purple-400" />
                                <h3 className="text-xl font-bold uppercase tracking-widest text-white">Education</h3>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-bold text-gray-200">Sri Aurobindo Institute of Technology</h4>
                                    <p className="text-xs font-mono text-purple-400 mb-2">Dec 2020 – Jul 2024</p>
                                    <p className="text-sm text-gray-400 font-light">B.Tech in Computer Science & Engineering<br />CGPA: 8.24/10 <span className="text-cyan-400">– Ranked 1st</span></p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} delay={0.3}
                            className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800"
                        >
                            <div className="flex items-center gap-2 mb-6">
                                <Award className="text-pink-400" />
                                <h3 className="text-xl font-bold uppercase tracking-widest text-white">Certifications</h3>
                            </div>
                            <ul className="space-y-3 text-sm text-gray-400 font-light">
                                <li>• Python Developer Certification — MSME, GOI</li>
                                <li>• Prompt Engineering — DeepLearning.ai</li>
                                <li>• Google Cloud AI Innovation Program</li>
                                <li>• IEEE Student Branch Chief Secretary (SAIT)</li>
                            </ul>
                        </motion.div>
                    </div>

                    {/* Right Column - Experience & Skills */}
                    <div className="lg:col-span-2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                            className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800"
                        >
                            <div className="flex items-center gap-2 mb-8">
                                <Brain className="text-cyan-400" />
                                <h3 className="text-xl font-bold uppercase tracking-widest text-white">Professional Experience</h3>
                            </div>

                            <div className="space-y-10 relative">
                                <div className="absolute left-1.5 top-2 w-[2px] h-[calc(100%-20px)] bg-gray-800" />

                                <div className="relative pl-8">
                                    <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-cyan-500 border-4 border-black" />
                                    <span className="text-xs font-mono text-cyan-400 uppercase">Sep 2025 – Present</span>
                                    <h4 className="text-lg font-bold text-white mt-1">Trainer of Practice — SCSIT</h4>
                                    <p className="text-sm font-light text-gray-500 mb-3">Symbiosis University of Applied Sciences</p>
                                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                                        Conduct hands-on practical sessions and lab training for undergraduates. Guide students on applied programming, AI/ML fundamentals, and mentor academic projects translating theory into working implementations.
                                    </p>
                                </div>

                                <div className="relative pl-8">
                                    <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-purple-500 border-4 border-black" />
                                    <span className="text-xs font-mono text-purple-400 uppercase">Nov 2024 – Jan 2026 (Remote)</span>
                                    <h4 className="text-lg font-bold text-white mt-1">NLP & ML Research Engineer</h4>
                                    <p className="text-sm font-light text-gray-500 mb-3">France-based Fintech Client</p>
                                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                                        Architected end-to-end NLP pipelines processing large-scale SEC regulatory filings (10-K, 10-Q), extracting Risk Factors with a 60% usability improvement. Designed alpha signal framework using semantic change detection and tail-risk analysis. Reduced noisy outputs by 40% via robust validation.
                                    </p>
                                </div>

                                <div className="relative pl-8">
                                    <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-gray-600 border-4 border-black" />
                                    <span className="text-xs font-mono text-gray-400 uppercase">Mar 2024 – Jul 2024</span>
                                    <h4 className="text-lg font-bold text-white mt-1">Project Intern – AI/ML</h4>
                                    <p className="text-sm font-light text-gray-500 mb-3">GeekTheory Pvt. Ltd.</p>
                                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                                        Integrated advanced ML models into production, improving prediction accuracy by 25%. Optimized AI prompt engineering strategies reducing dev timelines by 15%.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <div className="grid sm:grid-cols-2 gap-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} delay={0.2}
                                className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <Database className="text-cyan-400" />
                                    <h3 className="text-lg font-bold uppercase tracking-widest text-white">Data Eng.</h3>
                                </div>
                                <p className="text-sm text-gray-400 font-light leading-relaxed">
                                    Large-scale data processing (6M+ records), Web Scraping, BeautifulSoup4, Regex, Structured/Unstructured Parsing, Data Cleaning.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} delay={0.3}
                                className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <Code2 className="text-purple-400" />
                                    <h3 className="text-lg font-bold uppercase tracking-widest text-white">Dev & Tools</h3>
                                </div>
                                <p className="text-sm text-gray-400 font-light leading-relaxed">
                                    Python, Django, Streamlit, C++, SQL, PyTorch, TensorFlow, MLflow, Matplotlib, Seaborn, Git/GitHub, Linux.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
