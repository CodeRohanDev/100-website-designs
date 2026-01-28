import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-violet-950 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-cyan-400 mb-4">🏙️ Urban Living</h3>
                        <p className="text-gray-400">Modern condos and apartments in prime city locations.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-cyan-400">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-cyan-400">Home</Link></li>
                            <li><Link href="/properties" className="text-gray-400 hover:text-cyan-400">Properties</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-cyan-400">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-cyan-400">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>📞 +1 (555) URBAN-01</li>
                            <li>✉️ hello@urbanliving.com</li>
                            <li>📍 Downtown District</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-cyan-400">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-cyan-400">Instagram</a>
                            <a href="#" className="text-gray-400 hover:text-cyan-400">Facebook</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-violet-800 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Urban Living. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
