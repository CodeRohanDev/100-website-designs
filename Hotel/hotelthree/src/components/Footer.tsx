import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-emerald-950 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-amber-400">⛰️ ALPINE SUMMIT</h3>
                        <p className="text-gray-300">Luxury mountain resort in the heart of Aspen</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/rooms" className="block hover:text-amber-400 transition">Lodging</Link>
                            <Link href="/dining" className="block hover:text-amber-400 transition">Dining</Link>
                            <Link href="/amenities" className="block hover:text-amber-400 transition">Activities</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Contact</h4>
                        <p className="text-gray-300">1000 Summit Drive<br />Aspen, CO 81611</p>
                        <p className="text-gray-300 mt-2">Phone: (970) 555-ALPS</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Hours</h4>
                        <p className="text-gray-300">Front Desk: 24/7<br />Concierge: 7am - 10pm</p>
                    </div>
                </div>
                <div className="border-t border-emerald-800 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Alpine Summit Lodge. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
