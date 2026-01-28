import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12 border-t-4 border-red-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-black mb-4">
                            <span className="text-blue-400">VICTORY</span>
                            <span className="text-red-500"> LEGAL</span>
                        </h3>
                        <p className="leading-relaxed">
                            Aggressive personal injury attorneys fighting for maximum compensation. No fees unless we win your case.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/about" className="block hover:text-red-500 transition">
                                About Us
                            </Link>
                            <Link href="/practice-areas" className="block hover:text-red-500 transition">
                                Case Types
                            </Link>
                            <Link href="/attorneys" className="block hover:text-red-500 transition">
                                Our Attorneys
                            </Link>
                            <Link href="/contact" className="block hover:text-red-500 transition">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-white">Contact Us 24/7</h4>
                        <div className="space-y-2">
                            <p className="text-red-500 font-bold text-2xl">(555) WIN-CASE</p>
                            <p className="text-red-500 font-bold text-xl">(555) 946-2273</p>
                            <p>789 Justice Boulevard</p>
                            <p>Los Angeles, CA 90012</p>
                            <p>Email: win@victorylegal.com</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 Victory Legal. All rights reserved. | No fees unless we win.</p>
                </div>
            </div>
        </footer>
    );
}
