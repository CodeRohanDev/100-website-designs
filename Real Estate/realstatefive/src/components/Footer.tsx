import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-teal-600 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">🏖️ Coastal Retreats</h3>
                        <p className="text-teal-100">Your perfect beach vacation rental awaits.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-teal-100 hover:text-white">Home</Link></li>
                            <li><Link href="/properties" className="text-teal-100 hover:text-white">Properties</Link></li>
                            <li><Link href="/about" className="text-teal-100 hover:text-white">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-teal-100">
                            <li>📞 +1 (555) BEACH-01</li>
                            <li>✉️ stay@coastalretreats.com</li>
                            <li>📍 Beachfront Office</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-teal-100 hover:text-white">Instagram</a>
                            <a href="#" className="text-teal-100 hover:text-white">Facebook</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-teal-500 pt-8 text-center text-teal-100">
                    <p>&copy; 2026 Coastal Retreats. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
