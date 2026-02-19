import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const ModelComparison = () => {
    const models = [
        { name: "Naive Bayes", accuracy: 78, color: "bg-blue-400" },
        { name: "SVM", accuracy: 82, color: "bg-indigo-400" },
        { name: "LSTM", accuracy: 89, color: "bg-purple-400" },
        { name: "BERT (Base)", accuracy: 94, color: "bg-primary-light" },
    ];

    return (
        <section className="py-24 bg-dark-lighter/30">
            <div className="container mx-auto px-4">
                <SectionHeader
                    title="Model Excellence"
                    subtitle="Comparing the accuracy of various machine learning architectures used in our tool."
                />

                <div className="max-w-3xl mx-auto glass p-8 md:p-12 rounded-3xl">
                    <div className="space-y-10">
                        {models.map((model, idx) => (
                            <div key={idx} className="relative">
                                <div className="flex justify-between items-center mb-4">
                                    <h4 className="text-xl font-bold text-white flex items-center gap-3">
                                        <span className={`w-3 h-3 rounded-full ${model.color}`} />
                                        {model.name}
                                    </h4>
                                    <span className="text-primary-light font-bold font-poppins text-lg">{model.accuracy}%</span>
                                </div>

                                <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${model.accuracy}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: idx * 0.2, ease: "easeOut" }}
                                        className={`h-full ${model.color} relative`}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
                                    </motion.div>
                                </div>

                                {idx === 3 && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 2 }}
                                        className="absolute -right-4 -top-8 rotate-12"
                                    >
                                        <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-lg">CHOSEN MODEL</span>
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 pt-8 border-t border-white/10 text-center">
                        <p className="text-slate-400 italic">
                            "BERT consistently outperformed traditional models in handling sarcasm and complex linguistic nuances of social media language."
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ModelComparison;
