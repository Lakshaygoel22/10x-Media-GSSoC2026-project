"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Lock } from "lucide-react";

export default function AuthSection() {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <section className="py-24 bg-black border-y border-white/5">
            <div className="max-w-md mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-secondary p-8 rounded-2xl border border-white/10"
                >
                    <div className="flex justify-center mb-6">
                        <div className="p-3 bg-primary/10 rounded-full text-primary">
                            <Lock size={24} />
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-white text-center mb-6">
                        {isLogin ? "Client Login" : "Create Account"}
                    </h2>

                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label htmlFor="email" className="sr-only">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Password</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Password"
                                className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                            />
                        </div>

                        <button className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors">
                            {isLogin ? "Sign In" : "Sign Up"}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-gray-400 text-sm hover:text-white"
                        >
                            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
