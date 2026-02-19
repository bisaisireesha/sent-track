import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, Search, Map, FileDown, PieChart, LayoutTemplate } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Features = () => {
    const features = [
        { icon: <Zap />, title: "Real-time Tracking", desc: "Instantly capture and analyze sentiment as it happens on social platforms." },
        { icon: <Target />, title: "Topic Modeling", desc: "Identify key subjects and themes driving the conversations around your brand." },
        { icon: <Search />, title: "Keyword Extraction", desc: "Automatically extract the most relevant and trending terms from thousands of posts." },
        { icon: <Map />, title: "Geo-Mapping", desc: "Visualize sentiment distribution across different geographical regions." },
        { icon: <FileDown />, title: "Automated Reports", desc: "Generate and download comprehensive PDF/Excel reports with one click." },
        { icon: <PieChart />, title: "Trend Analysis", desc: "Monitor how brand perception evolves over days, weeks, or months." },
        { icon: <LayoutTemplate />, title: "Interactive UI", desc: "Clean, dashboard-style interface designed for maximum data clarity." },
        { icon: <Zap />, title: "API Integration", desc: "Seamless connection with Twitter/X, Instagram, and News API endpoints." },
    ];

    return (
        <section className="py-24 bg-dark-lighter/50">
            <div className="container mx-auto px-4">
                <SectionHeader
                    title="Powerful Features"
                    subtitle="A complete suite of tools for professional social media monitoring."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                            whileHover={{ y: -5 }}
                            className="glass p-6 rounded-2xl border border-white/5 group hover:border-primary/30 transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                {React.cloneElement(feature.icon, { className: "w-6 h-6" })}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
