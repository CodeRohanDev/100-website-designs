import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-stone-900 text-stone-300 py-12 border-t-4 border-amber-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4">
                            <span className="text-purple-400">Legacy & Trust</span>
                            <br />
                            <span className="text-amber-500">Estate Planning</span>
                        </h3>
                        <p className="leading-relaxed text-stone-400">
                            Protecting your legacy and securing your family's future through comprehensive estate planning services.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-stone-100">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/about" className="block hover:text-amber-500 transition">
                                About Us
                            </Link>
                            <Link href="/practice-areas" className="block hover:text-amber-500 transition">
                                Our Services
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
                        <h4 className="text-lg font-bold mb-4 text-stone-100">Contact Information</h4>
                        <div className="space-y-2 text-stone-400">
                            <p className="text-amber-500 font-bold text-xl">(555) 234-5678</p>
                            <p>123 Commonwealth Avenue</p>
                            <p>Boston, MA 02116</p>
                            <p>Email: info@legacytrust.com</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-stone-800 pt-8 text-center text-stone-500">
                    <p>&copy; 2026 Legacy & Trust Estate Planning. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
