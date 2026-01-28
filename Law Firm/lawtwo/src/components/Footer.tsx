import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-emerald-50 text-gray-700 py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-semibold mb-4 text-emerald-700">
                            Harmony Family Law
                        </h3>
                        <p className="leading-relaxed text-gray-600">
                            Compassionate legal guidance for families during life's most challenging transitions.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-emerald-700">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/about" className="block text-gray-600 hover:text-emerald-600 transition">
                                About Us
                            </Link>
                            <Link href="/practice-areas" className="block text-gray-600 hover:text-emerald-600 transition">
                                Practice Areas
                            </Link>
                            <Link href="/attorneys" className="block text-gray-600 hover:text-emerald-600 transition">
                                Our Attorneys
                            </Link>
                            <Link href="/contact" className="block text-gray-600 hover:text-emerald-600 transition">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-emerald-700">Contact Info</h4>
                        <div className="space-y-2 text-gray-600">
                            <p>456 Family Court Lane</p>
                            <p>Boston, MA 02101</p>
                            <p>Phone: (555) 234-5678</p>
                            <p>Email: info@harmonyfamilylaw.com</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-emerald-200 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 Harmony Family Law. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
