import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#333333] text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-[#008080] font-[family-name:var(--font-oswald)] tracking-wider">PURE</h3>
                        <p className="text-gray-400 font-light">Minimalist beauty studio</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-[#008080]">Quick Links</h4>
                        <div className="space-y-2 font-light">
                            <Link href="/about" className="block text-gray-400 hover:text-[#008080]">About</Link>
                            <Link href="/services" className="block text-gray-400 hover:text-[#008080]">Services</Link>
                            <Link href="/contact" className="block text-gray-400 hover:text-[#008080]">Contact</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-[#008080]">Hours</h4>
                        <p className="text-gray-400 font-light">Mon-Fri: 9am - 8pm</p>
                        <p className="text-gray-400 font-light">Sat: 9am - 6pm</p>
                        <p className="text-gray-400 font-light">Sun: 10am - 5pm</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-[#008080]">Contact</h4>
                        <p className="text-gray-400 font-light">123 Beauty Street</p>
                        <p className="text-gray-400 font-light">City, State 12345</p>
                        <p className="text-gray-400 font-light">Phone: (555) 123-4567</p>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 font-light">
                    <p>&copy; 2026 Pure Salon. All rights reserved. | <Link href="/legal" className="hover:text-[#008080]">Legal</Link></p>
                </div>
            </div>
        </footer>
    );
}
