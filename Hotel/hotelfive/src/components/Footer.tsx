import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-white py-12 border-t border-blue-500">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-blue-400">SKYLINE METROPOLITAN</h3>
                        <p className="text-gray-400">Modern luxury in downtown Chicago</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-blue-400">Navigate</h4>
                        <div className="space-y-2">
                            <Link href="/rooms" className="block hover:text-blue-400 transition">Rooms</Link>
                            <Link href="/dining" className="block hover:text-blue-400 transition">Dining</Link>
                            <Link href="/amenities" className="block hover:text-blue-400 transition">Amenities</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-blue-400">Contact</h4>
                        <p className="text-gray-400">100 N Michigan Avenue<br />Chicago, IL 60601</p>
                        <p className="text-gray-400 mt-2">Phone: (312) 555-CITY</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-blue-400">Hours</h4>
                        <p className="text-gray-400">Front Desk: 24/7<br />Concierge: Always Available</p>
                    </div>
                </div>
                <div className="border-t border-gray-900 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 Skyline Metropolitan. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
