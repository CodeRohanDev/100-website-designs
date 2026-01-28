import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#2D5016] text-[#FAF3E0] py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 font-[family-name:var(--font-merriweather)]">Nature's Touch</h3>
                        <p className="text-[#87A96B]">Organic beauty studio</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/about" className="block text-[#87A96B] hover:text-[#FAF3E0]">About</Link>
                            <Link href="/services" className="block text-[#87A96B] hover:text-[#FAF3E0]">Services</Link>
                            <Link href="/contact" className="block text-[#87A96B] hover:text-[#FAF3E0]">Contact</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Hours</h4>
                        <p className="text-[#87A96B]">Mon-Fri: 9am - 8pm</p>
                        <p className="text-[#87A96B]">Sat: 9am - 6pm</p>
                        <p className="text-[#87A96B]">Sun: 10am - 5pm</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Contact</h4>
                        <p className="text-[#87A96B]">123 Beauty Street</p>
                        <p className="text-[#87A96B]">City, State 12345</p>
                        <p className="text-[#87A96B]">Phone: (555) 123-4567</p>
                    </div>
                </div>
                <div className="border-t border-[#3a6020] mt-8 pt-8 text-center text-[#87A96B]">
                    <p>&copy; 2026 Nature's Touch. All rights reserved. | <Link href="/legal" className="hover:text-[#FAF3E0]">Legal</Link></p>
                </div>
            </div>
        </footer>
    );
}
