import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, BrainCircuit, Globe, Layout } from 'lucide-react';
import SectionHeader from './SectionHeader';

const TechStack = () => {
    const stacks = [
        {
            title: "Frontend",
            icon: <Layout className="w-6 h-6 text-blue-400" />,
            items: ["React", "Tailwind CSS", "JavaScript", "Framer Motion"]
        },
        {
            title: "Backend",
            icon: <Server className="w-6 h-6 text-green-400" />,
            items: ["Python", "FastAPI", "Uvicorn", "WebSockets"]
        },
        {
            title: "NLP & AI Core",
            icon: <BrainCircuit className="w-6 h-6 text-purple-400" />,
            items: ["BERT", "LSTM", "NLTK", "SpaCy", "Scikit-Learn"]
        },
        {
            title: "Database",
            icon: <Database className="w-6 h-6 text-yellow-400" />,
            items: ["MongoDB", "PostgreSQL", "Redis"]
        },
        {
            title: "Data Sources",
            icon: <Globe className="w-6 h-6 text-pink-400" />,
            items: ["Twitter API v2", "Social Media APIs", "BeautifulSoup"]
        },
        {
            title: "DevOps",
            icon: <Code2 className="w-6 h-6 text-orange-400" />,
            items: ["Docker", "Git", "VS Code", "Vite"]
        }
    ];

    return (
        <section id="tech" className="py-24 bg-dark-lighter/30">
            <div className="container mx-auto px-4">
                <SectionHeader
                    title="Technology Stack"
                    subtitle="Built using the most powerful and reliable modern technologies."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stacks.map((stack, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                            className="glass p-8 rounded-2xl hover:bg-white/10 transition-colors border border-white/5"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                                    {stack.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white">{stack.title}</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {stack.items.map((item, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-slate-400 hover:text-white hover:border-primary/50 transition-colors"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
