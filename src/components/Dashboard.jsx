import React from 'react';
import { motion } from 'framer-motion';
import {
    PieChart as RePieChart, Pie, Cell,
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend
} from 'recharts';
import SectionHeader from './SectionHeader';

const sentimentData = [
    { name: 'Positive', value: 45, color: '#10b981' },
    { name: 'Neutral', value: 30, color: '#f59e0b' },
    { name: 'Negative', value: 25, color: '#ef4444' },
];

const trendData = [
    { day: 'Mon', positive: 40, negative: 20 },
    { day: 'Tue', positive: 55, negative: 15 },
    { day: 'Wed', positive: 45, negative: 30 },
    { day: 'Thu', positive: 60, negative: 10 },
    { day: 'Fri', positive: 75, negative: 15 },
    { day: 'Sat', positive: 85, negative: 5 },
    { day: 'Sun', positive: 70, negative: 10 },
];

const keywordData = [
    { word: 'Reliable', count: 120 },
    { word: 'Fast', count: 95 },
    { word: 'Expensive', count: 45 },
    { word: 'Support', count: 80 },
    { word: 'Buggy', count: 30 },
];

const recentPosts = [
    { id: 1, user: '@tech_guru', content: "The new update is incredibly fast! Love the UI.", sentiment: "Positive", date: "2m ago" },
    { id: 2, user: '@disappointed_dev', content: "Support takes forever to respond. Frustrating.", sentiment: "Negative", date: "15m ago" },
    { id: 3, user: '@random_user', content: "Checking out the latest features today.", sentiment: "Neutral", date: "1h ago" },
    { id: 4, user: '@brand_fan', content: "Best service in the industry, hands down.", sentiment: "Positive", date: "3h ago" },
];

const Dashboard = () => {
    return (
        <section id="dashboard" className="py-24 relative">
            <div className="container mx-auto px-4">
                <SectionHeader
                    title="Interactive Dashboard"
                    subtitle="Real-time analytics visualization showing current brand health and sentiment trends."
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Pie Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass p-6 rounded-2xl"
                    >
                        <h3 className="text-lg font-bold text-white mb-6">Overall Sentiment Distribution</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <RePieChart>
                                    <Pie
                                        data={sentimentData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {sentimentData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    />
                                    <Legend />
                                </RePieChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Line Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass p-6 rounded-2xl"
                    >
                        <h3 className="text-lg font-bold text-white mb-6">Sentiment Trend (7 Days)</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={trendData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                    <XAxis dataKey="day" stroke="#94a3b8" />
                                    <YAxis stroke="#94a3b8" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    />
                                    <Legend />
                                    <Line type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981' }} />
                                    <Line type="monotone" dataKey="negative" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Bar Chart */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-6 rounded-2xl lg:col-span-1"
                    >
                        <h3 className="text-lg font-bold text-white mb-6">Top Keywords</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={keywordData} layout="vertical">
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="word" type="category" stroke="#94a3b8" width={80} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    />
                                    <Bar dataKey="count" fill="#4f46e5" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Recent Posts Table */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-6 rounded-2xl lg:col-span-2 overflow-hidden"
                    >
                        <h3 className="text-lg font-bold text-white mb-6">Recent Brand Mentions</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="text-xs uppercase text-slate-500 font-bold border-b border-white/10">
                                    <tr>
                                        <th className="px-4 py-3 text-white">Source</th>
                                        <th className="px-4 py-3 text-white">Content</th>
                                        <th className="px-4 py-3 text-white">Sentiment</th>
                                        <th className="px-4 py-3 text-white text-right">Time</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {recentPosts.map((post) => (
                                        <tr key={post.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                            <td className="px-4 py-4 font-medium text-primary-light">{post.user}</td>
                                            <td className="px-4 py-4 text-slate-300 max-w-xs truncate">{post.content}</td>
                                            <td className="px-4 py-4">
                                                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${post.sentiment === 'Positive' ? 'bg-green-500/10 text-green-400' :
                                                        post.sentiment === 'Negative' ? 'bg-red-500/10 text-red-400' :
                                                            'bg-yellow-500/10 text-yellow-400'
                                                    }`}>
                                                    {post.sentiment}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4 text-right text-slate-500">{post.date}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Dashboard;
