import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#001F3F] text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-[#8A2BE2] font-[family-name:var(--font-montserrat)]">Vivid Salon</h3>
                        <p className="text-[#E6E6FA]">Bold beauty studio</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-[#8A2BE2]">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/about" className="block text-[#E6E6FA] hover:text-[#8A2BE2]">About</Link>
                            <Link href="/services" className="block text-[#E6E6FA] hover:text-[#8A2BE2]">Services</Link>
                            <Link href="/contact" className="block text-[#E6E6FA] hover:text-[#8A2BE2]">Contact</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-[#8A2BE2]">Hours</h4>
                        <p className="text-[#E6E6FA]">Mon-Fri: 9am - 8pm</p>
                        <p className="text-[#E6E6FA]">Sat: 9am - 6pm</p>
                        <p className="text-[#E6E6FA]">Sun: 10am - 5pm</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-[#8A2BE2]">Contact</h4>
                        <p className="text-[#E6E6FA]">123 Beauty Street</p>
                        <p className="text-[#E6E6FA]">City, State 12345</p>
                        <p className="text-[#E6E6FA]">Phone: (555) 123-4567</p>
                    </div>
                </div>
                <div className="border-t border-[#003366] mt-8 pt-8 text-center text-[#E6E6FA]">
                    <p>&copy; 2026 Vivid Salon. All rights reserved. | <Link href="/legal" className="hover:text-[#8A2BE2]">Legal</Link></p>
                </div>
            </div>
        </footer>
    );
}
