import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-blue-950 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-cyan-400 mb-4">⚓ Ocean Odyssey</h3>
                        <p className="text-gray-300">
                            Luxury cruise experiences across the world's most beautiful oceans.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-cyan-400">Explore</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-300 hover:text-cyan-400">Home</Link></li>
                            <li><Link href="/destinations" className="text-gray-300 hover:text-cyan-400">Destinations</Link></li>
                            <li><Link href="/tours" className="text-gray-300 hover:text-cyan-400">Cruises</Link></li>
                            <li><Link href="/about" className="text-gray-300 hover:text-cyan-400">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-cyan-400">Contact</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li>🌊 info@oceanodyssey.com</li>
                            <li>📞 +1 (555) CRUISE-ME</li>
                            <li>⚓ 789 Harbor Drive</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-cyan-400">Follow</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-300 hover:text-cyan-400">Facebook</a>
                            <a href="#" className="text-gray-300 hover:text-cyan-400">Instagram</a>
                            <a href="#" className="text-gray-300 hover:text-cyan-400">YouTube</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-blue-800 pt-8 text-center text-gray-300">
                    <p>&copy; 2026 Ocean Odyssey. Sail the world in luxury. 🌊</p>
                </div>
            </div>
        </footer>
    );
}
