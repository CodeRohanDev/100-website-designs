import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-gray-300 py-12 border-t-4 border-amber-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-amber-500">THE GRAND MERIDIAN</h3>
                        <p className="leading-relaxed">Experience unparalleled luxury in the heart of New York City.</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/rooms" className="block hover:text-amber-500 transition">Rooms & Suites</Link>
                            <Link href="/dining" className="block hover:text-amber-500 transition">Dining</Link>
                            <Link href="/amenities" className="block hover:text-amber-500 transition">Amenities</Link>
                            <Link href="/contact" className="block hover:text-amber-500 transition">Contact</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-white">Contact</h4>
                        <div className="space-y-2">
                            <p className="text-amber-500 font-bold">(212) 555-GRAND</p>
                            <p>123 Fifth Avenue</p>
                            <p>New York, NY 10001</p>
                            <p>reservations@grandmeridian.com</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 The Grand Meridian Hotel. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
