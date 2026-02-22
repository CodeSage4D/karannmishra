"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { FolderGit2, SquareArrowOutUpRight } from "lucide-react";

export default function ProjectsSection() {
    const projects = [
        {
            title: "Aurxon Property Broker",
            type: "Fullstack Digital Solution",
            problem: "Traditional property broking lacks scalable digital lead generation.",
            solution: "Engineered a modern, responsive platform with advanced property management and lead capture workflows.",
            impact: "Increased lead conversion speed and modernized the entire user journey.",
            tags: ["Next.js", "Tailwind", "PostgreSQL", "Animations"],
        },
        {
            title: "Architect Console",
            type: "Interactive Immersive UI",
            problem: "Initial interface felt like a standard form card sequence.",
            solution: "Redesigned into an immersive, fluid, dark-mode prioritized trending design for architects.",
            impact: "Enhanced user engagement and professional perception significantly.",
            tags: ["React", "Framer Motion", "UI/UX", "Creative Dev"],
        },
        {
            title: "Romantic Memory Wall",
            type: "Creative Motion Experience",
            problem: "Static image galleries are emotionally detached.",
            solution: "Developed a continuous, looping 3D depth slideshow mapping deep emotional narratives.",
            impact: "Created a deeply personal, touching experience that relives moments interactively.",
            tags: ["Three.js", "GSAP", "React", "WebGL"],
        },
        {
            title: "AI/ML Dev Toolkit",
            type: "Developer Tools",
            problem: "Integrating AI models into web apps was repetitive and boilerplate heavy.",
            solution: "Built a toolkit library combining neural network visualizers and ML edge functions.",
            impact: "Reduced integration time by 60% for future AI-driven applications.",
            tags: ["TypeScript", "TensorFlow.js", "Edge Compute", "NPM"],
        }
    ];

    return (
        <section id="projects" className="relative py-32 px-6 flex justify-center text-white bg-black/80">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mb-16"
                >
                    <div className="inline-flex items-center gap-3 decoration-cyan-400 mb-4">
                        <FolderGit2 className="text-cyan-400" />
                        <h3 className="text-xl md:text-2xl font-mono text-cyan-400 tracking-wider uppercase">Compiled Artifacts</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-4">
                        Mission <span className="text-gradient">Critical</span> Projects
                    </h2>
                    <p className="text-gray-400 font-light max-w-2xl">
                        A selection of complex systems and immersive experiences built to solve real-world problems.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-20">
                    {projects.map((project, idx) => (
                        <ProjectCard key={idx} project={project} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            onMouseMove={handleMouseMove}
            className="group relative flex flex-col justify-between bg-gray-900/50 border border-gray-800 rounded-3xl p-8 overflow-hidden hover:border-cyan-500/50 transition-colors duration-500"
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(14, 165, 233, 0.1),
              transparent 80%
            )
          `,
                }}
            />
            <div>
                <div className="flex justify-between items-start mb-6">
                    <p className="text-cyan-400 font-mono text-xs md:text-sm uppercase tracking-widest">{project.type}</p>
                    <SquareArrowOutUpRight className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors cursor-pointer" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-300 transition-colors">{project.title}</h3>

                <div className="space-y-3 mb-8">
                    <p className="text-sm text-gray-400"><span className="text-gray-300 font-semibold">Problem:</span> {project.problem}</p>
                    <p className="text-sm text-gray-400"><span className="text-cyan-400 font-semibold">Solution:</span> {project.solution}</p>
                    <p className="text-sm text-gray-400"><span className="text-purple-400 font-semibold">Impact:</span> {project.impact}</p>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-black/60 border border-gray-700 rounded-full text-xs font-mono text-gray-300">
                        {tag}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}
