import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-red-950 text-white py-12 border-t-2 border-amber-500">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-amber-400">THE HERITAGE MANOR</h3>
                        <p className="text-gray-300">Historic elegance in Boston</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Explore</h4>
                        <div className="space-y-2">
                            <Link href="/rooms" className="block hover:text-amber-400 transition">Rooms</Link>
                            <Link href="/dining" className="block hover:text-amber-400 transition">Dining</Link>
                            <Link href="/amenities" className="block hover:text-amber-400 transition">Amenities</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Contact</h4>
                        <p className="text-gray-300">100 Beacon Street<br />Boston, MA 02108</p>
                        <p className="text-gray-300 mt-2">Phone: (617) 555-MANOR</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-amber-400">Hours</h4>
                        <p className="text-gray-300">Front Desk: 24/7<br />Concierge: 7am - 11pm</p>
                    </div>
                </div>
                <div className="border-t border-red-900 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 The Heritage Manor. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
