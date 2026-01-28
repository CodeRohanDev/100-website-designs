import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <h3 className="text-2xl font-light tracking-widest mb-4 text-white">
                            LENS & LIGHT
                        </h3>
                        <p className="text-gray-400 leading-relaxed">
                            Professional photography capturing life's most precious moments with artistic vision and technical excellence.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-light mb-4 text-white tracking-wide">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/portfolio" className="block text-gray-400 hover:text-white transition">
                                Portfolio
                            </Link>
                            <Link href="/about" className="block text-gray-400 hover:text-white transition">
                                About
                            </Link>
                            <Link href="/services" className="block text-gray-400 hover:text-white transition">
                                Services
                            </Link>
                            <Link href="/contact" className="block text-gray-400 hover:text-white transition">
                                Contact
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-light mb-4 text-white tracking-wide">Connect</h4>
                        <div className="space-y-2 text-gray-400">
                            <p>Email: hello@lensandlight.com</p>
                            <p>Phone: (555) 123-4567</p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className="hover:text-white transition">Instagram</a>
                                <a href="#" className="hover:text-white transition">Facebook</a>
                                <a href="#" className="hover:text-white transition">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 Lens & Light Photography. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
