import React from 'react';
import { Github, Mail, Linkedin, Twitter, ExternalLink } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark-darker border-t border-white/5 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="lg:col-span-1">
                        <h3 className="text-xl font-bold font-poppins text-white mb-6">SentTrack</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Development of a Sentiment Analysis Tool for Social Media Brand Monitoring.
                            A Real-Time Research Minor Project submitted for the Department of Computer Science.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white/5 rounded-lg text-slate-400 hover:text-primary transition-colors hover:bg-primary/10">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-lg text-slate-400 hover:text-primary transition-colors hover:bg-primary/10">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-lg text-slate-400 hover:text-primary transition-colors hover:bg-primary/10">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Team Details</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li>
                                <span className="block text-slate-500 text-[10px] uppercase font-bold">Student Name</span>
                                <span className="text-white">Eswar (Project Lead)</span>
                            </li>
                            <li>
                                <span className="block text-slate-500 text-[10px] uppercase font-bold">Department</span>
                                <span className="text-white">Computer Science & Engineering</span>
                            </li>
                            <li>
                                <span className="block text-slate-500 text-[10px] uppercase font-bold">Academic Year</span>
                                <span className="text-white">Final Year (2025-26)</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Project Guide</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li>
                                <span className="block text-slate-500 text-[10px] uppercase font-bold">Supervised By</span>
                                <span className="text-white">Dr. Sarah Johnson</span>
                            </li>
                            <li>
                                <span className="block text-slate-500 text-[10px] uppercase font-bold">Designation</span>
                                <span className="text-white">Assistant Professor (NLP Specialist)</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li>
                                <a href="#abstract" className="hover:text-primary transition-colors flex items-center gap-2">
                                    View Abstract <ExternalLink className="w-3 h-3" />
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                                    Download Report <ExternalLink className="w-3 h-3" />
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                                    Github Repository <ExternalLink className="w-3 h-3" />
                                </a>
                            </li>
                            <li>
                                <button className="flex items-center gap-2 hover:text-primary transition-colors">
                                    <Mail className="w-4 h-4" /> contact@eswar.dev
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-[11px] uppercase tracking-widest font-bold">
                        © 2026 SentTrack Research Project. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-[11px] uppercase tracking-widest font-bold text-slate-500">
                        <a href="#" className="hover:text-white transition-colors">Documentation</a>
                        <a href="#" className="hover:text-white transition-colors">License</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
