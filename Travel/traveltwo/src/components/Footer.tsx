import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-orange-500 mb-4">🎒 Nomad Trails</h3>
                        <p className="text-gray-400">
                            Budget-friendly adventures for young travelers exploring the world.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-purple-400">Explore</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-orange-500">Home</Link></li>
                            <li><Link href="/destinations" className="text-gray-400 hover:text-orange-500">Destinations</Link></li>
                            <li><Link href="/tours" className="text-gray-400 hover:text-orange-500">Tours</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-orange-500">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-purple-400">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>📧 hello@nomadtrails.com</li>
                            <li>📱 +1 (555) 987-6543</li>
                            <li>📍 456 Backpacker Ave</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-purple-400">Social</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-orange-500">Instagram</a>
                            <a href="#" className="text-gray-400 hover:text-orange-500">TikTok</a>
                            <a href="#" className="text-gray-400 hover:text-orange-500">YouTube</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Nomad Trails. Adventure awaits! 🌍</p>
                </div>
            </div>
        </footer>
    );
}
