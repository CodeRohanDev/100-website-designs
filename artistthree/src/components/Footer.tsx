import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-purple-900 via-pink-900 to-orange-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-black mb-4 bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                            COLORWAVE
                        </h3>
                        <p className="text-pink-200">
                            Vibrant art that brings color to life. Creating bold, playful, and energetic visual experiences.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-yellow-300">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/portfolio" className="block text-pink-200 hover:text-yellow-300 transition">
                                Portfolio
                            </Link>
                            <Link href="/about" className="block text-pink-200 hover:text-yellow-300 transition">
                                About
                            </Link>
                            <Link href="/services" className="block text-pink-200 hover:text-yellow-300 transition">
                                Services
                            </Link>
                            <Link href="/contact" className="block text-pink-200 hover:text-yellow-300 transition">
                                Contact
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-yellow-300">Connect</h4>
                        <div className="space-y-2 text-pink-200">
                            <p>Email: hello@colorwave.art</p>
                            <p>Phone: (555) 789-0123</p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className="text-2xl hover:text-yellow-300 transition">📷</a>
                                <a href="#" className="text-2xl hover:text-yellow-300 transition">🎨</a>
                                <a href="#" className="text-2xl hover:text-yellow-300 transition">💼</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-pink-700 pt-8 text-center text-pink-200">
                    <p>&copy; 2026 ColorWave Art. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
