"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Alex Johnson",
        role: "CEO, TechStart",
        content: "10X Media transformed our online presence. The team is professional, creative, and data-driven.",
        image: "/api/placeholder/400/320" // Placeholder, in real app use Next Image
    },
    {
        name: "Sarah Williams",
        role: "Marketing Director, LuxeFashion",
        content: "The best agency we've worked with. Our sales doubled within 6 months of starting the partnership.",
        image: "/api/placeholder/400/320"
    },
    {
        name: "Michael Chen",
        role: "Founder, GrowthHacks",
        content: "Incredible results. Their AI automation strategies saved us countless hours and improved lead quality.",
        image: "/api/placeholder/400/320"
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">What Our Clients Say</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-secondary p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-colors"
                        >
                            <div className="flex gap-1 mb-4 text-primary">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-300 mb-6 italic">"{t.content}"</p>
                            <div className="flex items-center gap-4">
                                <img 
                                    src={t.image} 
                                    alt={t.name} 
                                    className="w-10 h-10 rounded-full object-cover"
                                    loading="lazy"
                                />
                                <div>
                                    <h4 className="text-white font-semibold text-sm">{t.name}</h4>
                                    <p className="text-gray-500 text-xs">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
