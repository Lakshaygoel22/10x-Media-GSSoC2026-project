"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export default function Booking() {
    return (
        <section id="booking" className="py-24 bg-dark">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-secondary p-8 rounded-3xl border border-white/10 shadow-2xl shadow-primary/10"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Book Your Free Strategy Call</h2>
                    <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                        Pick a time that fits your schedule — let’s talk growth.
                    </p>

                    <div className="relative w-full h-[700px] bg-white rounded-xl overflow-hidden mb-8">
                        <iframe
                            src="https://calendly.com/lakshaytrw24/ai-booking-demo"
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            title="Calendly Scheduling"
                            className="w-full h-full"
                        ></iframe>
                    </div>

                    <Link
                        href="https://calendly.com/lakshaytrw24/ai-booking-demo"
                        target="_blank"
                        className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors text-sm"
                    >
                        Having trouble? Open in New Tab <ExternalLink size={14} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
