import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-amber-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">🌾 Ranch & Land</h3>
                        <p className="text-amber-200">Your gateway to country living and wide open spaces.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-amber-200 hover:text-white">Home</Link></li>
                            <li><Link href="/properties" className="text-amber-200 hover:text-white">Properties</Link></li>
                            <li><Link href="/about" className="text-amber-200 hover:text-white">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-amber-200">
                            <li>📞 +1 (555) RANCH-1</li>
                            <li>✉️ info@ranchandland.com</li>
                            <li>📍 Rural Office</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-amber-200 hover:text-white">Facebook</a>
                            <a href="#" className="text-amber-200 hover:text-white">Instagram</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-amber-800 pt-8 text-center text-amber-200">
                    <p>&copy; 2026 Ranch & Land. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
