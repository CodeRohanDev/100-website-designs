import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-black border-t-2 border-cyan-500 text-cyan-400 py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-pink-500 tracking-wider">
                            CYBER<span className="text-cyan-400">ART</span>
                        </h3>
                        <p className="text-gray-400">
                            Futuristic digital art pushing the boundaries of creativity and technology. Welcome to the future of art.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-pink-500 uppercase tracking-wide">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/portfolio" className="block text-gray-400 hover:text-cyan-400 transition">
                                Portfolio
                            </Link>
                            <Link href="/about" className="block text-gray-400 hover:text-cyan-400 transition">
                                About
                            </Link>
                            <Link href="/services" className="block text-gray-400 hover:text-cyan-400 transition">
                                Services
                            </Link>
                            <Link href="/contact" className="block text-gray-400 hover:text-cyan-400 transition">
                                Contact
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-pink-500 uppercase tracking-wide">Connect</h4>
                        <div className="space-y-2 text-gray-400">
                            <p>Email: contact@cyberart.io</p>
                            <p>Phone: (555) 999-0000</p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className="text-2xl hover:text-pink-500 transition">📷</a>
                                <a href="#" className="text-2xl hover:text-pink-500 transition">🎨</a>
                                <a href="#" className="text-2xl hover:text-pink-500 transition">💼</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-cyan-900 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 CyberArt. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
