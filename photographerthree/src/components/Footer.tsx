import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 py-16 border-t border-amber-500/20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-amber-500">
                            ELITE LENS
                        </h3>
                        <p className="text-slate-400 leading-relaxed">
                            Premium photography services for discerning clients. Capturing sophistication and elegance in every frame.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-slate-200">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/portfolio" className="block text-slate-400 hover:text-amber-500 transition">
                                Portfolio
                            </Link>
                            <Link href="/about" className="block text-slate-400 hover:text-amber-500 transition">
                                About
                            </Link>
                            <Link href="/services" className="block text-slate-400 hover:text-amber-500 transition">
                                Services
                            </Link>
                            <Link href="/contact" className="block text-slate-400 hover:text-amber-500 transition">
                                Contact
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-slate-200">Connect</h4>
                        <div className="space-y-2 text-slate-400">
                            <p>Email: contact@elitelens.com</p>
                            <p>Phone: (555) 345-6789</p>
                            <div className="flex gap-4 mt-4">
                                <a href="#" className="hover:text-amber-500 transition">Instagram</a>
                                <a href="#" className="hover:text-amber-500 transition">LinkedIn</a>
                                <a href="#" className="hover:text-amber-500 transition">Vimeo</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-slate-800 pt-8 text-center text-slate-500">
                    <p>&copy; 2026 Elite Lens Photography. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
