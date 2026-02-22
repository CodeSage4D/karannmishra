"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        { name: "Story", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Resume", href: "#resume" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/70 backdrop-blur-xl border-b border-gray-800/50 py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
                <a href="#" className="text-2xl font-black text-white tracking-tighter mix-blend-difference cursor-none z-50">
                    KM<span className="text-cyan-400">.</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <ul className="flex items-center gap-8">
                        {links.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className="text-sm font-mono text-gray-300 hover:text-cyan-400 transition-colors cursor-none uppercase tracking-widest"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <a
                        href="/KARANN_MISHRA_Resume.pdf"
                        download="KARANN_MISHRA_Resume.pdf"
                        onClick={(e) => {
                            // Fallback alert if file doesn't exist
                            fetch('/KARANN_MISHRA_Resume.pdf').then(res => {
                                if (!res.ok) alert("Please place 'KARANN_MISHRA_Resume.pdf' in the 'public' folder first!");
                            });
                        }}
                        className="group relative flex items-center gap-2 px-5 py-2.5 bg-cyan-950/50 text-cyan-400 font-mono text-sm uppercase tracking-wider border border-cyan-800/50 rounded-full overflow-hidden hover:bg-cyan-900 transition-colors cursor-none"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
                        <span className="relative z-10">Export Resume</span>
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-gray-300 z-50 cursor-none"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-gray-800 md:hidden flex flex-col items-center py-8 gap-6 z-40"
                    >
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-lg font-mono text-gray-300 hover:text-cyan-400 uppercase tracking-widest cursor-none"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="/KARANN_MISHRA_Resume.pdf"
                            download
                            className="mt-4 flex items-center gap-2 px-6 py-3 bg-cyan-950 text-cyan-400 border border-cyan-800 rounded-full uppercase tracking-wider cursor-none font-mono"
                        >
                            <Download className="w-4 h-4" /> Download Resume
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
