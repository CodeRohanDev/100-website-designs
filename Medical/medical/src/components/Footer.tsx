import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-sky-400">HealthCare Plus</h3>
                        <p className="text-gray-400">Comprehensive family medical care</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-sky-400">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/services" className="block hover:text-sky-400 transition">Services</Link>
                            <Link href="/doctors" className="block hover:text-sky-400 transition">Our Doctors</Link>
                            <Link href="/about" className="block hover:text-sky-400 transition">About Us</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-sky-400">Contact</h4>
                        <p className="text-gray-400">123 Medical Plaza<br />New York, NY 10001</p>
                        <p className="text-gray-400 mt-2">Phone: (212) 555-CARE</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-sky-400">Hours</h4>
                        <p className="text-gray-400">Mon-Fri: 8am - 6pm<br />Sat: 9am - 2pm<br />Sun: Closed</p>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 HealthCare Plus Medical Center. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
