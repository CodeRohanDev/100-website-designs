import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-teal-400 mb-4">🏡 HomeStart</h3>
                        <p className="text-gray-400">Making homeownership accessible for everyone.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-teal-400">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-teal-400">Home</Link></li>
                            <li><Link href="/properties" className="text-gray-400 hover:text-teal-400">Properties</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-teal-400">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-teal-400">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>📞 +1 (555) HOME-123</li>
                            <li>✉️ hello@homestart.com</li>
                            <li>📍 456 Main St, USA</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-teal-400">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-teal-400">Facebook</a>
                            <a href="#" className="text-gray-400 hover:text-teal-400">Instagram</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 HomeStart. Your journey home starts here. 🏡</p>
                </div>
            </div>
        </footer>
    );
}
