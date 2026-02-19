import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingDown, Users, Search } from 'lucide-react';
import SectionHeader from './SectionHeader';

const ProblemStatement = () => {
    const problems = [
        {
            icon: <Users className="w-8 h-8" />,
            title: "Interaction Overload",
            desc: "Brands receive thousands of social interactions every minute, making manual analysis impossible."
        },
        {
            icon: <TrendingDown className="w-8 h-8" />,
            title: "Inefficient Monitoring",
            desc: "Standard tools lack real-time context and nuanced understanding of human emotions."
        },
        {
            icon: <Search className="w-8 h-8" />,
            title: "Silent PR Hazards",
            desc: "Negative sentiment spreads fast. Missing a critical complaint can lead to massive PR damage."
        }
    ];

    return (
        <section id="problem" className="py-24 bg-dark-lighter/50 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <SectionHeader
                    title="The Challenge"
                    subtitle="Social media is the heartbeat of a brand, but it's too fast and too loud for humans to track effectively."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {problems.map((prob, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card flex flex-col items-center text-center group"
                        >
                            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mb-6 group-hover:bg-red-500/20 transition-all duration-300 border border-red-500/20">
                                {prob.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">{prob.title}</h3>
                            <p className="text-slate-400">{prob.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-16 p-8 rounded-2xl border border-red-500/10 bg-red-500/5 flex flex-col md:flex-row items-center gap-6"
                >
                    <div className="p-4 bg-red-500/20 rounded-full">
                        <AlertCircle className="w-10 h-10 text-red-400" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-white mb-2 underline decoration-red-500/50 decoration-2 underline-offset-4">Critical Industry Gap</h4>
                        <p className="text-slate-300">
                            There is an urgent need for automated, high-accuracy sentiment classification that can
                            process streams of data in milliseconds and provide actionable intelligence to brand managers.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProblemStatement;
