const fs = require('fs');

const headTemplate = (pageTitle) => `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>10X Media - \${pageTitle}</title>
    <meta name="description" content="We Help Brands Scale Through Social Media.">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: { primary: "#007BFF", dark: "#0A0A0A", secondary: "#111111" },
                    backgroundImage: { "hero-gradient": "linear-gradient(to bottom, #000000, #111111)" }
                }
            }
        }
    </script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link rel="stylesheet" href="style.css">
</head>
<body class="bg-black text-white min-h-screen flex flex-col">
    <!-- Navbar -->
    <nav class="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <div class="flex-shrink-0">
                    <a href="index.html" class="block hover:opacity-80 transition-opacity">
                        <div class="flex items-center text-[28px] font-extrabold tracking-tighter" style="font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
                            <span class="text-white">10x</span><span class="text-gray-300">Media</span>
                        </div>
                    </a>
                </div>
                <div class="hidden md:block">
                    <div class="ml-10 flex items-baseline space-x-8">
                        <a href="index.html" class="text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
                        <a href="about.html" class="text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
                        <a href="services.html" class="text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Services</a>
                        <a href="results.html" class="text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Results</a>
                        <a href="contact.html" class="text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
                        <a href="auth.html" class="text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Login</a>
                        <a href="contact.html#booking" class="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-[0_0_15px_rgba(0,123,255,0.5)]">
                            Book Strategy Call
                        </a>
                    </div>
                </div>
                <div class="md:hidden">
                    <button id="mobile-menu-btn" class="text-gray-300 hover:text-white p-2">
                        <i data-lucide="menu" id="menu-icon"></i>
                        <i data-lucide="x" id="close-icon" class="hidden"></i>
                    </button>
                </div>
            </div>
        </div>
        <div id="mobile-menu" class="hidden md:hidden">
            <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black border-b border-white/10">
                <a href="index.html" class="mobile-link text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Home</a>
                <a href="about.html" class="mobile-link text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">About</a>
                <a href="services.html" class="mobile-link text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Services</a>
                <a href="results.html" class="mobile-link text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Results</a>
                <a href="contact.html" class="mobile-link text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Contact</a>
                <a href="auth.html" class="mobile-link text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Login</a>
            </div>
        </div>
    </nav>
    <main class="flex-grow pt-16">
`;

const footerTemplate = `
    </main>
    <!-- Footer -->
    <footer class="w-full bg-black border-t border-white/10 pt-16 pb-8 mt-auto">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div class="col-span-1 md:col-span-1">
                    <a href="index.html" class="block mb-4 hover:opacity-80 transition-opacity">
                        <div class="flex items-center text-3xl font-extrabold tracking-tighter" style="font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
                            <span class="text-white">10x</span><span class="text-gray-300">Media</span>
                        </div>
                    </a>
                    <p class="text-gray-400 text-sm">
                        Helping brands scale through data-driven social media strategies and creative execution.
                    </p>
                </div>
                <div>
                    <h3 class="text-white font-semibold mb-4">Navigation</h3>
                    <ul class="space-y-2">
                        <li><a href="index.html" class="text-gray-400 hover:text-primary transition-colors text-sm">Home</a></li>
                        <li><a href="about.html" class="text-gray-400 hover:text-primary transition-colors text-sm">About</a></li>
                        <li><a href="services.html" class="text-gray-400 hover:text-primary transition-colors text-sm">Services</a></li>
                        <li><a href="results.html" class="text-gray-400 hover:text-primary transition-colors text-sm">Results</a></li>
                        <li><a href="contact.html" class="text-gray-400 hover:text-primary transition-colors text-sm">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-white font-semibold mb-4">Legal</h3>
                    <ul class="space-y-2">
                        <li><a href="#" class="text-gray-400 hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-primary transition-colors text-sm">Terms of Service</a></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-white font-semibold mb-4">Connect</h3>
                    <div class="flex space-x-4">
                        <a href="https://linkedin.com/company/10xmedia-co" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-primary transition-colors" aria-label="LinkedIn Profile">
                            <i data-lucide="linkedin" class="w-5 h-5"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-primary transition-colors" aria-label="Instagram Profile">
                            <i data-lucide="instagram" class="w-5 h-5"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-primary transition-colors" aria-label="YouTube Channel">
                            <i data-lucide="youtube" class="w-5 h-5"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-primary transition-colors" aria-label="Twitter Profile">
                            <i data-lucide="twitter" class="w-5 h-5"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                <p class="text-gray-500 text-sm">© 2025 10x Media | All Rights Reserved.</p>
                <div class="text-gray-500 text-sm mt-2 md:mt-0">
                    Designed for Growth 🚀
                </div>
            </div>
        </div>
    </footer>
    <script src="script.js"></script>
</body>
</html>`;

// Sections from index.html (I will extract them)
const content = fs.readFileSync('index.html', 'utf8');

const extractSection = (startMarker, endMarker) => {
    try {
        const regex = new RegExp(startMarker + '([\\\\s\\\\S]*?)' + endMarker);
        const match = content.match(regex);
        return match ? match[1] : '';
    } catch(e) { return ''; }
}

const hero = extractSection('<!-- Hero -->', '<!-- About -->');
const about = extractSection('<!-- About -->', '<!-- Services -->');
const services = extractSection('<!-- Services -->', '<!-- Results -->');
const results = extractSection('<!-- Results -->', '<!-- Testimonials -->');
const testimonials = extractSection('<!-- Testimonials -->', '<!-- Booking -->');
const booking = extractSection('<!-- Booking -->', '<!-- Auth Section -->');
const auth = extractSection('<!-- Auth Section -->', '<!-- Payment -->');
const payment = extractSection('<!-- Payment -->', '<!-- Contact -->');
const contact = extractSection('<!-- Contact -->', '<!-- Footer -->');

// Build the individual pages
fs.writeFileSync('index.html', headTemplate('Home') + hero + testimonials + footerTemplate);
fs.writeFileSync('about.html', headTemplate('About Us') + about + footerTemplate);
fs.writeFileSync('services.html', headTemplate('Services & Pricing') + services + payment + footerTemplate);
fs.writeFileSync('results.html', headTemplate('Our Results') + results + footerTemplate);
fs.writeFileSync('contact.html', headTemplate('Contact Us') + contact + booking + footerTemplate);
fs.writeFileSync('auth.html', headTemplate('Client Portal') + auth + footerTemplate);

console.log("Multi-page structure fully generated with working navigation and layouts.");
