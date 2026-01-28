import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-gray-300 py-12 border-t border-amber-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-amber-500">
                            Sterling & Associates
                        </h3>
                        <p className="leading-relaxed">
                            Providing exceptional legal services with integrity, professionalism, and dedication to our clients' success.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/about" className="block hover:text-amber-500 transition">
                                About Us
                            </Link>
                            <Link href="/practice-areas" className="block hover:text-amber-500 transition">
                                Practice Areas
                            </Link>
                            <Link href="/attorneys" className="block hover:text-amber-500 transition">
                                Our Attorneys
                            </Link>
                            <Link href="/contact" className="block hover:text-amber-500 transition">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-white">Contact Info</h4>
                        <div className="space-y-2">
                            <p>123 Legal Plaza, Suite 500</p>
                            <p>New York, NY 10001</p>
                            <p>Phone: (555) 123-4567</p>
                            <p>Email: info@sterlinglaw.com</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Sterling & Associates. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
