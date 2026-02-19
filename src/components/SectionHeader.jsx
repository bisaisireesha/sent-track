import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ title, subtitle, centered = true }) => {
    return (
        <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-4">
                    {title}
                </h2>
                {subtitle && (
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                )}
                <div className={`h-1.5 w-20 bg-primary rounded-full mt-4 ${centered ? 'mx-auto' : ''}`} />
            </motion.div>
        </div>
    );
};

export default SectionHeader;
