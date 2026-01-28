import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12 border-t-2 border-emerald-500">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-emerald-500 mb-4">📊 Capital Investments</h3>
                        <p className="text-gray-400">Commercial real estate investment opportunities.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-emerald-500">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-emerald-500">Home</Link></li>
                            <li><Link href="/properties" className="text-gray-400 hover:text-emerald-500">Properties</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-emerald-500">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-emerald-500">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>📞 +1 (555) INVEST-1</li>
                            <li>✉️ invest@capital.com</li>
                            <li>📍 Wall Street, NYC</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-emerald-500">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-emerald-500">LinkedIn</a>
                            <a href="#" className="text-gray-400 hover:text-emerald-500">Twitter</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Capital Investments. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
