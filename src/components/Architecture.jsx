import React from 'react';
import { motion } from 'framer-motion';
import { Database, Scissors, Filter, Cpu, LayoutDashboard, ArrowDown } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Architecture = () => {
    const flow = [
        { icon: <Database />, title: "Data Ingestion", desc: "API Streams & Web Scraping" },
        { icon: <Scissors />, title: "Preprocessing", desc: "Tokenization & Normalization" },
        { icon: <Filter />, title: "Feature Extraction", desc: "TF-IDF & Word Embeddings" },
        { icon: <Cpu />, title: "Model Inference", desc: "BERT / LSTM Classification" },
        { icon: <LayoutDashboard />, title: "Visualization", desc: "Real-time Dashboard" },
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <SectionHeader
                    title="System Architecture"
                    subtitle="The flow of data from raw social media streams to intelligent sentiment insights."
                />

                <div className="relative flex flex-col items-center space-y-8 max-w-4xl mx-auto">
                    {flow.map((item, index) => (
                        <React.Fragment key={index}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="w-full relative z-10"
                            >
                                <div className="glass-card flex items-center gap-8 p-6 md:p-8 hover:translate-x-2 transition-transform">
                                    <div className="shrink-0 w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary-light shadow-inner">
                                        {React.cloneElement(item.icon, { className: "w-8 h-8" })}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                                        <p className="text-slate-400">{item.desc}</p>
                                    </div>
                                </div>
                            </motion.div>

                            {index < flow.length - 1 && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    whileInView={{ opacity: 1, height: 32 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="flex flex-col items-center"
                                >
                                    <ArrowDown className="text-primary w-6 h-6 animate-bounce" />
                                </motion.div>
                            )}
                        </React.Fragment>
                    ))}

                    {/* Connective background line */}
                    <div className="absolute top-10 bottom-10 left-1/2 md:left-[5.5rem] w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent -z-0 hidden md:block" />
                </div>
            </div>
        </section>
    );
};

export default Architecture;
