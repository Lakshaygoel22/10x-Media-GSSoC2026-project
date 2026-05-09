"use client";

import { motion } from "framer-motion";


const caseStudies = [
    {
        client: "TechFlow Inc.",
        metric: "320% Increase in Engagement",
        description: "Complete social media revamp leading to record community growth in 3 months.",
        color: "from-blue-500 to-cyan-500"
    },
    {
        client: "UrbanStyle",
        metric: "4.5x ROAS on Paid Ads",
        description: "Targeted Instagram ad campaigns that scaled e-commerce sales significantly.",
        color: "from-purple-500 to-pink-500"
    },
    {
        client: "FinWise",
        metric: "10k+ Leads Generated",
        description: "AI-driven lead generation funnel setup for a fintech consulting firm.",
        color: "from-amber-400 to-orange-500"
    }
];

export default function Results() {
    return (
        <section id="results" className="py-24 bg-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Results That Speak</h2>
                    <p className="text-gray-400 text-lg">Don't just take our word for it. See the impact we've made.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {caseStudies.map((study, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative group overflow-hidden rounded-3xl"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${study.color} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                            <div className="relative p-8 h-full flex flex-col justify-between border border-white/5 hover:border-white/20 transition-colors bg-white/5">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">{study.client}</h3>
                                    <div className="text-3xl font-bold text-white mb-4 leading-tight">{study.metric}</div>
                                    <p className="text-gray-300">{study.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
