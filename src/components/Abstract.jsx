import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Brain, Share2, Activity } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Abstract = () => {
    const keywords = [
        { icon: <Cpu className="w-6 h-6" />, text: 'NLP Core' },
        { icon: <Brain className="w-6 h-6" />, text: 'ML Models' },
        { icon: <Share2 className="w-6 h-6" />, text: 'Social APIs' },
        { icon: <Activity className="w-6 h-6" />, text: 'Analytics' },
    ];

    return (
        <section id="abstract" className="py-32 relative overflow-hidden bg-dark-darker">
            <div className="container mx-auto px-4 relative z-10">
                <SectionHeader title="Deep Project Insight" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="glass-card mb-8">
                            <h3 className="text-2xl font-bold text-white mb-6 font-poppins underline decoration-primary/50 decoration-4 underline-offset-8">The Vision</h3>
                            <p className="text-slate-300 leading-relaxed text-lg mb-6">
                                In the age of digital transformation, brands are bombarded with thousands of social interactions daily.
                                Understanding the sentiment behind these interactions is no longer optional—it's critical for survival.
                            </p>
                            <p className="text-slate-300 leading-relaxed text-lg">
                                Our Sentiment Analysis Tool (SentTrack) leverages state-of-the-art Natural Language Processing (NLP)
                                techniques and Transformer-based models like BERT to classify social media interactions with 94%+
                                precision in <span className="text-primary-light font-bold">real-time</span>.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {keywords.map((item, index) => (
                                <div key={index} className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 hover:bg-white/10 transition-all group">
                                    <div className="text-primary mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                                    <span className="text-[10px] font-bold text-slate-400 text-center uppercase tracking-widest">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full animate-pulse" />
                        <div className="relative glass p-4 rounded-3xl overflow-hidden shadow-2xl">
                            <div className="bg-dark/80 h-full w-full rounded-2xl overflow-hidden aspect-square flex flex-col p-8 border border-white/5 group">
                                <div className="flex-1 flex items-center justify-center">
                                    <div className="relative">
                                        <div className="w-56 h-56 border-2 border-primary/20 border-t-primary rounded-full animate-spin duration-[5s]" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-40 h-40 border-b-2 border-indigo-500/50 rounded-full animate-spin-reverse duration-[7s]" />
                                        </div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Brain className="w-20 h-20 text-primary-light animate-pulse" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6 mt-8">
                                    <div>
                                        <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-wide">
                                            <span>Model Confidence</span>
                                            <span>98.4%</span>
                                        </div>
                                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '98.4%' }}
                                                transition={{ duration: 2, delay: 0.5 }}
                                                className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-[0_0_10px_#4f46e5]"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                                            <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest">Neural Cluster Active</span>
                                        </div>
                                        <div className="text-[10px] text-slate-500 font-mono">ID: 0x82f..921</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Abstract;
