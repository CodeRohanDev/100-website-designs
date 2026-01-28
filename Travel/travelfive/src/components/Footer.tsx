import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-stone-900 text-amber-100 py-12 border-t-4 border-amber-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-serif font-bold text-amber-500 mb-4">🏛️ Heritage Routes</h3>
                        <p className="text-stone-400">
                            Discover the world's cultural treasures and historical wonders.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-serif font-semibold mb-4 text-amber-500">Explore</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-stone-400 hover:text-amber-500">Home</Link></li>
                            <li><Link href="/destinations" className="text-stone-400 hover:text-amber-500">Destinations</Link></li>
                            <li><Link href="/tours" className="text-stone-400 hover:text-amber-500">Tours</Link></li>
                            <li><Link href="/about" className="text-stone-400 hover:text-amber-500">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-serif font-semibold mb-4 text-amber-500">Contact</h4>
                        <ul className="space-y-2 text-stone-400">
                            <li>📧 heritage@routes.com</li>
                            <li>📞 +1 (555) HISTORY</li>
                            <li>🏛️ 321 Museum Lane</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-serif font-semibold mb-4 text-amber-500">Follow</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-stone-400 hover:text-amber-500">Facebook</a>
                            <a href="#" className="text-stone-400 hover:text-amber-500">Instagram</a>
                            <a href="#" className="text-stone-400 hover:text-amber-500">Pinterest</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-stone-700 pt-8 text-center text-stone-400">
                    <p>&copy; 2026 Heritage Routes. Preserving history through travel. 🏛️</p>
                </div>
            </div>
        </footer>
    );
}
