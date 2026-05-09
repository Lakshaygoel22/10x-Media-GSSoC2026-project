"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Award } from "lucide-react";

const stats = [
    { label: "Happy Clients", value: "80+", icon: Users },
    { label: "Successful Campaigns", value: "120+", icon: Award },
    { label: "Average Growth", value: "250%", icon: TrendingUp },
];

export default function About() {
    return (
        <section id="about" className="py-24 bg-dark relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            We’re Not Just a Marketing Agency — We’re Your <span className="text-primary">Growth Partners.</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-6">
                            Founded by Lakshay Goel, 10X Media is a modern performance-driven agency. We don't just post content; we build systems that drive revenue.
                        </p>
                        <p className="text-gray-400 text-lg mb-8">
                            We combine data-backed strategy with creative execution to ensure your brand stands out in a crowded digital landscape.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`${index === 2 ? "sm:col-span-2" : ""} bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors`}
                            >
                                <stat.icon className="text-primary mb-4" size={32} />
                                <h3 className="text-4xl font-bold text-white mb-2">{stat.value}</h3>
                                <p className="text-gray-400">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
