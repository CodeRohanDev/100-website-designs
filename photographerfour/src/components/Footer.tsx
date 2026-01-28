import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-teal-400">
                            Artisan Shots
                        </h3>
                        <p className="text-gray-400 leading-relaxed">
                            Creative photography that captures the artistry in every moment. Bringing imagination and technical skill together.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/portfolio" className="block text-gray-400 hover:text-teal-400 transition">
                                Portfolio
                            </Link>
                            <Link href="/about" className="block text-gray-400 hover:text-teal-400 transition">
                                About
                            </Link>
                            <Link href="/services" className="block text-gray-400 hover:text-teal-400 transition">
                                Services
                            </Link>
                            <Link href="/contact" className="block text-gray-400 hover:text-teal-400 transition">
                                Contact
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-white">Connect</h4>
                        <div className="space-y-2 text-gray-400">
                            <p>Email: hello@artisanshots.com</p>
                            <p>Phone: (555) 456-7890</p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className="hover:text-teal-400 transition">Instagram</a>
                                <a href="#" className="hover:text-teal-400 transition">Behance</a>
                                <a href="#" className="hover:text-teal-400 transition">Pinterest</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 Artisan Shots Photography. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
