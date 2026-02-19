import React from 'react';
import { motion } from 'framer-motion';
import { Play, Download, BookOpen } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-dark-darker">
            {/* Dynamic Background elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[150px] animate-pulse delay-700" />

                {/* Animated Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.05]"
                    style={{ backgroundImage: 'radial-gradient(circle, #4f46e5 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                {/* Floating Data Particles */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: Math.random() * 1000, x: Math.random() * 2000 }}
                        animate={{
                            y: [null, Math.random() * -500],
                            opacity: [0, 0.3, 0]
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 10
                        }}
                        className="absolute h-1 w-1 bg-primary-light rounded-full"
                    />
                ))}
            </div>

            <div className="container mx-auto px-4 z-10 text-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-primary-light text-[10px] font-bold mb-8 tracking-[0.2em] uppercase"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Real-Time Research Project 2026
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl lg:text-9xl font-black font-poppins mb-10 leading-[0.8] tracking-tighter">
                        <span className="text-white">REIMAGINE</span>
                        <br />
                        <span className="text-gradient">SENTIMENT</span>
                    </h1>

                    <p className="text-lg md:text-2xl text-slate-400 max-w-4xl mx-auto mb-12 leading-relaxed font-inter font-medium">
                        Next-gen emotional intelligence using <span className="text-white border-b border-primary/50">Advanced NLP</span> and <span className="text-white border-b border-purple-500/50 text-gradient">BERT Architectures</span> for precise real-time monitoring.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-primary flex items-center gap-3 py-4 px-10 text-lg group"
                        >
                            <Play className="w-6 h-6 fill-current group-hover:animate-pulse" />
                            Live Demo
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-secondary flex items-center gap-3 py-4 px-10 text-lg bg-white/5 border-white/10 hover:border-primary/50"
                        >
                            <Download className="w-6 h-6" />
                            Project Report
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Decorative scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block">
                <div className="w-6 h-10 border border-slate-700 rounded-full flex justify-center p-2 bg-dark/50 pointer-events-none">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_#4f46e5]"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
