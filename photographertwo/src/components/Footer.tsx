import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-stone-800 text-stone-300 py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <h3 className="text-2xl font-serif mb-4 text-stone-100">
                            Natural Frames
                        </h3>
                        <p className="text-stone-400 leading-relaxed">
                            Capturing authentic moments in their natural beauty. Photography that tells your story with warmth and honesty.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg mb-4 text-stone-100">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/portfolio" className="block text-stone-400 hover:text-stone-100 transition">
                                Portfolio
                            </Link>
                            <Link href="/about" className="block text-stone-400 hover:text-stone-100 transition">
                                About
                            </Link>
                            <Link href="/services" className="block text-stone-400 hover:text-stone-100 transition">
                                Services
                            </Link>
                            <Link href="/contact" className="block text-stone-400 hover:text-stone-100 transition">
                                Contact
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg mb-4 text-stone-100">Connect</h4>
                        <div className="space-y-2 text-stone-400">
                            <p>Email: hello@naturalframes.com</p>
                            <p>Phone: (555) 234-5678</p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className="hover:text-stone-100 transition">Instagram</a>
                                <a href="#" className="hover:text-stone-100 transition">Pinterest</a>
                                <a href="#" className="hover:text-stone-100 transition">Facebook</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-stone-700 pt-8 text-center text-stone-500">
                    <p>&copy; 2026 Natural Frames Photography. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
