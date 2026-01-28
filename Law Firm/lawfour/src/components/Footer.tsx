import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4">
                            <span className="text-orange-400">New Horizons</span> Immigration Law
                        </h3>
                        <p className="leading-relaxed text-teal-100">
                            Helping families achieve their American dream through compassionate, expert immigration legal services.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/about" className="block hover:text-orange-400 transition text-teal-100">
                                About Us
                            </Link>
                            <Link href="/practice-areas" className="block hover:text-orange-400 transition text-teal-100">
                                Our Services
                            </Link>
                            <Link href="/attorneys" className="block hover:text-orange-400 transition text-teal-100">
                                Our Team
                            </Link>
                            <Link href="/contact" className="block hover:text-orange-400 transition text-teal-100">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4">Contact Information</h4>
                        <div className="space-y-2 text-teal-100">
                            <p className="text-orange-400 font-bold text-xl">(555) 789-0123</p>
                            <p>456 Liberty Avenue</p>
                            <p>Miami, FL 33130</p>
                            <p>Email: info@newhorizonslaw.com</p>
                            <p className="mt-4 font-semibold">Se habla español • Falamos português</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-teal-500 pt-8 text-center text-teal-100">
                    <p>&copy; 2026 New Horizons Immigration Law. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
