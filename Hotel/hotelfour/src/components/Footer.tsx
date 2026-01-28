import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-orange-950 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-amber-400">🌵 DESERT MIRAGE</h3>
                        <p className="text-gray-300">Luxury wellness resort in Scottsdale</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Explore</h4>
                        <div className="space-y-2">
                            <Link href="/rooms" className="block hover:text-amber-400 transition">Accommodations</Link>
                            <Link href="/dining" className="block hover:text-amber-400 transition">Dining</Link>
                            <Link href="/amenities" className="block hover:text-amber-400 transition">Spa & Wellness</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Contact</h4>
                        <p className="text-gray-300">5000 Desert Vista Road<br />Scottsdale, AZ 85251</p>
                        <p className="text-gray-300 mt-2">Phone: (480) 555-OASIS</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Hours</h4>
                        <p className="text-gray-300">Reception: 24/7<br />Spa: 8am - 8pm Daily</p>
                    </div>
                </div>
                <div className="border-t border-orange-900 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Desert Mirage Resort. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
