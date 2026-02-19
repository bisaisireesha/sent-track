import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, PieChart, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';

const ProposedSolution = () => {
    const steps = [
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Real-time Processing",
            desc: "Concurrent stream processing for instantaneous results from Twitter/X and Instagram APIs."
        },
        {
            icon: <Sparkles className="w-6 h-6" />,
            title: "Advanced AI Core",
            desc: "Multi-layered neural networks (LSTM + BERT) for deep contextual understanding of sarcasm and slang."
        },
        {
            icon: <PieChart className="w-6 h-6" />,
            title: "Visual Intelligence",
            desc: "Interactive dashboards that translate complex data into clear, actionable sentiment trends."
        },
        {
            icon: <ShieldCheck className="w-6 h-6" />,
            title: "Automated Alerts",
            desc: "Threshold-based notification system that triggers immediate alerts when negative sentiment spikes."
        }
    ];

    return (
        <section id="solution" className="py-24 relative">
            <div className="container mx-auto px-4">
                <SectionHeader
                    title="Our Innovation"
                    subtitle="We bridge the gap between Big Data and Brand Intelligence using cutting-edge NLP architecture."
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="order-2 lg:order-1"
                    >
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-primary blur opacity-25" />
                            <div className="relative glass rounded-3xl p-8 overflow-hidden">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-3 h-3 rounded-full bg-red-400" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                    <div className="w-3 h-3 rounded-full bg-green-400" />
                                    <div className="h-0.5 flex-1 bg-white/10 ml-4" />
                                </div>

                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="h-2 w-1/3 bg-white/10 rounded" />
                                        <div className="h-2 w-1/4 bg-white/10 rounded" />
                                    </div>
                                    <div className="h-2 w-full bg-white/10 rounded" />
                                    <div className="h-2 w-5/6 bg-white/10 rounded" />
                                    <div className="h-32 w-full bg-primary/10 rounded-xl border border-primary/20 flex items-center justify-center">
                                        <motion.div
                                            animate={{ scale: [1, 1.1, 1] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            className="bg-primary/30 p-4 rounded-full"
                                        >
                                            <Sparkles className="w-10 h-10 text-primary-light" />
                                        </motion.div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="h-10 bg-green-500/10 border border-green-500/20 rounded-lg" />
                                        <div className="h-10 bg-yellow-500/10 border border-yellow-500/20 rounded-lg" />
                                        <div className="h-10 bg-red-500/10 border border-red-500/20 rounded-lg" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="order-1 lg:order-2 space-y-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex gap-6 p-6 rounded-2xl hover:bg-white/5 transition-colors group"
                            >
                                <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                                    {step.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                    <p className="text-slate-400">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProposedSolution;
