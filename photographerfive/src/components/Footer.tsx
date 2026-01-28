import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-rose-950 text-neutral-300 py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <h3 className="text-2xl font-serif italic mb-4 text-rose-200">
                            Refined Moments
                        </h3>
                        <p className="text-neutral-400 leading-relaxed">
                            Elegant photography capturing life's most precious moments with timeless sophistication and refined artistry.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg mb-4 text-rose-200">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/portfolio" className="block text-neutral-400 hover:text-rose-200 transition">
                                Portfolio
                            </Link>
                            <Link href="/about" className="block text-neutral-400 hover:text-rose-200 transition">
                                About
                            </Link>
                            <Link href="/services" className="block text-neutral-400 hover:text-rose-200 transition">
                                Services
                            </Link>
                            <Link href="/contact" className="block text-neutral-400 hover:text-rose-200 transition">
                                Contact
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg mb-4 text-rose-200">Connect</h4>
                        <div className="space-y-2 text-neutral-400">
                            <p>Email: hello@refinedmoments.com</p>
                            <p>Phone: (555) 567-8901</p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className="hover:text-rose-200 transition">Instagram</a>
                                <a href="#" className="hover:text-rose-200 transition">Facebook</a>
                                <a href="#" className="hover:text-rose-200 transition">Pinterest</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-rose-900 pt-8 text-center text-neutral-500">
                    <p>&copy; 2026 Refined Moments Photography. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
