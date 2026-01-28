import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-amber-900 text-amber-50 py-12 border-t-4 border-amber-700">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-4 text-amber-200">
                            Vintage Arts
                        </h3>
                        <p className="text-amber-100 font-serif">
                            Timeless art inspired by the golden age of creativity. Bringing nostalgia and elegance to modern spaces.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-4 text-amber-200">Quick Links</h4>
                        <div className="space-y-2 font-serif">
                            <Link href="/portfolio" className="block text-amber-100 hover:text-amber-300 transition">
                                Portfolio
                            </Link>
                            <Link href="/about" className="block text-amber-100 hover:text-amber-300 transition">
                                About
                            </Link>
                            <Link href="/services" className="block text-amber-100 hover:text-amber-300 transition">
                                Services
                            </Link>
                            <Link href="/contact" className="block text-amber-100 hover:text-amber-300 transition">
                                Contact
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-4 text-amber-200">Connect</h4>
                        <div className="space-y-2 text-amber-100 font-serif">
                            <p>Email: hello@vintagearts.com</p>
                            <p>Phone: (555) 456-7890</p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className="text-2xl hover:text-amber-300 transition">📷</a>
                                <a href="#" className="text-2xl hover:text-amber-300 transition">🎨</a>
                                <a href="#" className="text-2xl hover:text-amber-300 transition">💼</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-amber-700 pt-8 text-center text-amber-100 font-serif">
                    <p>&copy; 2026 Vintage Arts. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
