import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-black text-gray-300 py-12 border-t-2 border-red-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4">
                            <span className="text-red-600">JUSTICE</span> DEFENDERS
                        </h3>
                        <p className="leading-relaxed">
                            Aggressive criminal defense representation. Available 24/7 for arrests and emergencies.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-white uppercase">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/about" className="block hover:text-red-600 transition">
                                About Us
                            </Link>
                            <Link href="/practice-areas" className="block hover:text-red-600 transition">
                                Practice Areas
                            </Link>
                            <Link href="/attorneys" className="block hover:text-red-600 transition">
                                Our Attorneys
                            </Link>
                            <Link href="/contact" className="block hover:text-red-600 transition">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-white uppercase">24/7 Emergency Contact</h4>
                        <div className="space-y-2">
                            <p className="text-red-600 font-bold text-xl">(555) 345-6789</p>
                            <p>789 Justice Boulevard</p>
                            <p>Chicago, IL 60601</p>
                            <p>Email: defense@justicedefenders.com</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; 2026 Justice Defenders. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
