import Link from "next/link";
import { Linkedin, Instagram, Youtube, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full bg-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent block mb-4">
                            10X Media
                        </Link>
                        <p className="text-gray-400 text-sm">
                            Helping brands scale through data-driven social media strategies and creative execution.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Navigation</h3>
                        <ul className="space-y-2">
                            {['Home', 'About', 'Services', 'Results', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link href={`#${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`} className="text-gray-400 hover:text-primary transition-colors text-sm">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="https://linkedin.com/company/10xmedia-co" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="LinkedIn Profile">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="Instagram Profile">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="YouTube Channel">
                                <Youtube size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="Twitter Profile">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">© 2025 10x Media | All Rights Reserved.</p>
                    <div className="text-gray-500 text-sm mt-2 md:mt-0">
                        Designed for Growth 🚀
                    </div>
                </div>
            </div>
        </footer>
    );
}
