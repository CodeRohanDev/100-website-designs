import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-amber-500 mb-4">🏛️ Prime Properties</h3>
                        <p className="text-gray-400">Luxury real estate for discerning clients.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-amber-500">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-amber-500">Home</Link></li>
                            <li><Link href="/properties" className="text-gray-400 hover:text-amber-500">Properties</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-amber-500">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-amber-500">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>📞 +1 (555) LUXURY-1</li>
                            <li>✉️ info@primeproperties.com</li>
                            <li>📍 123 Elite Ave, NYC</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-amber-500">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-amber-500">Facebook</a>
                            <a href="#" className="text-gray-400 hover:text-amber-500">Instagram</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Prime Properties. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
