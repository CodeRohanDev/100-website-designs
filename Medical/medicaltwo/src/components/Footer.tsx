import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-blue-950 text-white py-12 border-t-4 border-red-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-3xl">❤️</span>
                            <span className="text-red-500">HeartCare</span>
                        </h3>
                        <p className="text-gray-400">Advanced cardiovascular care</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-red-500">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/services" className="block hover:text-red-500 transition">Services</Link>
                            <Link href="/doctors" className="block hover:text-red-500 transition">Cardiologists</Link>
                            <Link href="/about" className="block hover:text-red-500 transition">About Us</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-red-500">Contact</h4>
                        <p className="text-gray-400">456 Heart Avenue<br />Los Angeles, CA 90001</p>
                        <p className="text-gray-400 mt-2">Phone: (310) 555-HEART</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-red-500">Hours</h4>
                        <p className="text-gray-400">Mon-Fri: 7am - 7pm<br />Sat: 8am - 4pm<br />Sun: Emergency Only</p>
                    </div>
                </div>
                <div className="border-t border-blue-900 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 HeartCare Cardiology Center. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
