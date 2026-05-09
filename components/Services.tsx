"use client";

import { motion } from "framer-motion";
import { Share2, BarChart2, PenTool, Bot } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
    {
        title: "Social Media Management",
        description: "Full-service management including content creation, scheduling, and community engagement.",
        icon: Share2,
    },
    {
        title: "Paid Ad Campaigns",
        description: "High-ROI ad campaigns on Facebook, Instagram, and LinkedIn to drive targeted traffic.",
        icon: BarChart2,
    },
    {
        title: "Branding & Design",
        description: "Visual identity that speaks to your audience. Logos, guidelines, and assets.",
        icon: PenTool,
    },
    {
        title: "AI-Powered Automation",
        description: "Leverage AI to automate workflows, lead gen, and customer interactions.",
        icon: Bot,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What We Do</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Comprehensive digital solutions tailored for exponential growth.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-2xl bg-secondary border border-white/5 hover:border-primary transition-all duration-300 group relative overflow-hidden"
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary text-primary group-hover:text-white transition-colors">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <Link
                        href="https://calendly.com/lakshaytrw24/ai-booking-demo"
                        target="_blank"
                        className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors font-semibold"
                    >
                        Get a Custom Strategy <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
