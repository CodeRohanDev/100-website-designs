import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-cyan-600 to-cyan-700 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4">
                            <span className="text-white">SEASIDE</span>
                            <span className="text-orange-400"> PARADISE</span>
                        </h3>
                        <p className="leading-relaxed text-cyan-100">Your tropical escape awaits at Miami's most beautiful beachfront resort.</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                        <div className="space-y-2 text-cyan-100">
                            <Link href="/rooms" className="block hover:text-orange-400 transition">Rooms</Link>
                            <Link href="/dining" className="block hover:text-orange-400 transition">Dining</Link>
                            <Link href="/amenities" className="block hover:text-orange-400 transition">Activities</Link>
                            <Link href="/contact" className="block hover:text-orange-400 transition">Contact</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4">Contact</h4>
                        <div className="space-y-2 text-cyan-100">
                            <p className="text-orange-400 font-bold text-xl">(305) 555-BEACH</p>
                            <p>456 Ocean Drive</p>
                            <p>Miami Beach, FL 33139</p>
                            <p>paradise@seasideresort.com</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-cyan-500 pt-8 text-center text-cyan-100">
                    <p>&copy; 2026 Seaside Paradise Resort. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
