"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
    {
        name: "Starter",
        price: "₹9,999",
        features: ["Social Media Management", "2 Platforms", "Weekly Reports", "Email Support"],
        popular: false
    },
    {
        name: "Growth",
        price: "₹24,999",
        features: ["All Starter Features", "Paid Ad Campaigns", "Content Creation", "Priority Support"],
        popular: true
    },
    {
        name: "Elite",
        price: "Custom",
        features: ["Full Service", "AI Automation", "Dedicated Account Manager", "24/7 Support"],
        popular: false
    }
];

export default function Payment() {
    return (
        <section className="py-24 bg-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Complete Your Payment Securely</h2>
                    <p className="text-gray-400">Choose the plan that fits your growth needs.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative p-8 rounded-2xl border ${plan.popular ? 'border-primary bg-primary/5' : 'border-white/10 bg-secondary'}`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                                    POPULAR
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                            <div className="text-3xl font-bold text-white mb-6">
                                {plan.price}<span className="text-sm text-gray-400 font-normal">/month</span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center text-gray-300 text-sm">
                                        <Check size={16} className="text-primary mr-2" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${plan.popular
                                    ? 'bg-primary hover:bg-blue-600 text-white'
                                    : 'bg-white/10 hover:bg-white/20 text-white'
                                }`}>
                                Choose Plan
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
