import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-amber-500 mb-4">✈️ Wanderlust Adventures</h3>
                        <p className="text-gray-400">
                            Creating unforgettable luxury adventure experiences around the world.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-amber-500">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-amber-500">Home</Link></li>
                            <li><Link href="/destinations" className="text-gray-400 hover:text-amber-500">Destinations</Link></li>
                            <li><Link href="/tours" className="text-gray-400 hover:text-amber-500">Tours</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-amber-500">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-amber-500">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>📞 +1 (555) 123-4567</li>
                            <li>✉️ info@wanderlust.com</li>
                            <li>📍 123 Travel St, NYC</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-amber-500">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-amber-500">Facebook</a>
                            <a href="#" className="text-gray-400 hover:text-amber-500">Instagram</a>
                            <a href="#" className="text-gray-400 hover:text-amber-500">Twitter</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Wanderlust Adventures. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
