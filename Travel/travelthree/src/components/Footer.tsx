import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-emerald-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-lime-400 mb-4">🌿 EcoVoyage</h3>
                        <p className="text-gray-300">
                            Sustainable travel experiences that protect our planet for future generations.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-lime-400">Explore</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-300 hover:text-lime-400">Home</Link></li>
                            <li><Link href="/destinations" className="text-gray-300 hover:text-lime-400">Destinations</Link></li>
                            <li><Link href="/tours" className="text-gray-300 hover:text-lime-400">Tours</Link></li>
                            <li><Link href="/about" className="text-gray-300 hover:text-lime-400">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-lime-400">Contact</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li>🌍 eco@voyage.com</li>
                            <li>📞 +1 (555) ECO-TRIP</li>
                            <li>🌱 Carbon Neutral Since 2020</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-lime-400">Certifications</h4>
                        <p className="text-gray-300 text-sm">
                            ♻️ Carbon Neutral<br />
                            🌿 Eco-Certified<br />
                            🌍 Sustainable Tourism
                        </p>
                    </div>
                </div>
                <div className="border-t border-emerald-700 pt-8 text-center text-gray-300">
                    <p>&copy; 2026 EcoVoyage. Travel responsibly. 🌍</p>
                </div>
            </div>
        </footer>
    );
}
