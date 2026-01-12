import { Terminal, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { projects } from '../content';

export const Projects = () => {
    return (
        <section id="projects" className="py-20 px-4 min-h-screen flex flex-col justify-center">
            <div className="max-w-6xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 mb-12"
                >
                    <Terminal className="text-primary" />
                    <h2 className="text-3xl font-bold text-white">
                        <span className="text-primary">./</span>
                        PROJECTS
                    </h2>
                    <div className="h-[1px] bg-primary/30 flex-grow ml-4"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-black/50 border border-primary/30 p-6 hover:border-primary transition-colors duration-300"
                        >
                            <div className="absolute top-0 right-0 p-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                <div className="w-2 h-2 bg-primary animate-pulse"></div>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="text-xs font-mono text-accent border border-accent/30 px-2 py-1">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-white hover:text-secondary transition-colors"
                            >
                                <Github size={16} />
                                <span>SOURCE</span>
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
