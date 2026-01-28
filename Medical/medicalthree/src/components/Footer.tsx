import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-purple-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-3xl">🌟</span>
                            <span className="text-orange-400">Bright Kids</span>
                        </h3>
                        <p className="text-purple-200">Caring for children's health</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-orange-400">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/services" className="block hover:text-orange-400 transition">Services</Link>
                            <Link href="/doctors" className="block hover:text-orange-400 transition">Our Doctors</Link>
                            <Link href="/about" className="block hover:text-orange-400 transition">About Us</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-orange-400">Contact</h4>
                        <p className="text-purple-200">789 Rainbow Lane<br />Seattle, WA 98101</p>
                        <p className="text-purple-200 mt-2">Phone: (206) 555-KIDS</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-orange-400">Hours</h4>
                        <p className="text-purple-200">Mon-Fri: 8am - 6pm<br />Sat: 9am - 3pm<br />Sun: Closed</p>
                    </div>
                </div>
                <div className="border-t border-purple-800 pt-8 text-center text-purple-300">
                    <p>&copy; 2026 Bright Kids Pediatric Center. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
