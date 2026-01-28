import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-3xl">✨</span>
                            <span className="text-emerald-400">ClearSkin</span>
                        </h3>
                        <p className="text-gray-400">Expert dermatology & aesthetics</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-emerald-400">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/services" className="block hover:text-emerald-400 transition">Services</Link>
                            <Link href="/doctors" className="block hover:text-emerald-400 transition">Dermatologists</Link>
                            <Link href="/about" className="block hover:text-emerald-400 transition">About Us</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-emerald-400">Contact</h4>
                        <p className="text-gray-400">888 Radiance Boulevard<br />San Diego, CA 92101</p>
                        <p className="text-gray-400 mt-2">Phone: (619) 555-SKIN</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-emerald-400">Hours</h4>
                        <p className="text-gray-400">Mon-Fri: 8am - 6pm<br />Sat: 9am - 3pm<br />Sun: Closed</p>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 ClearSkin Dermatology & Aesthetics. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
