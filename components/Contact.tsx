"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold text-white mb-6">Let’s Grow Together</h2>
                        <p className="text-gray-400 mb-8">
                            Ready to take your brand to the next level? Contact us today for a free consultation.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center text-gray-300">
                                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mr-4 text-primary">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Email</p>
                                    <a href="mailto:hello@10xmedia.co" className="hover:text-primary transition-colors">hello@10xmedia.co</a>
                                </div>
                            </div>

                            <div className="flex items-center text-gray-300">
                                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mr-4 text-primary">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Phone</p>
                                    <a href="tel:+919876543210" className="hover:text-primary transition-colors">+91-XXXXXXXXXX</a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-secondary p-8 rounded-2xl border border-white/10"
                    >
                        <form className="space-y-4">
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Name</label>
                                <input type="text" required className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors invalid:border-red-500/50 invalid:text-red-500" />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Email</label>
                                <input type="email" required className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors invalid:border-red-500/50 invalid:text-red-500" />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Message</label>
                                <textarea rows={4} required className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors invalid:border-red-500/50 invalid:text-red-500"></textarea>
                            </div>
                            <button className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors shadow-[0_0_15px_rgba(0,123,255,0.3)]">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
