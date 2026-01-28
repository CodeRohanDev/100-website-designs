import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-blue-100">
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div>
                        <h3 className="text-2xl font-light tracking-widest mb-4">
                            <span className="text-blue-600">ARTIST</span><span className="text-gray-800">TWO</span>
                        </h3>
                        <p className="text-gray-600 font-light">Minimalist art and design for modern spaces.</p>
                    </div>
                    <div>
                        <h4 className="text-gray-800 font-medium mb-4">Navigation</h4>
                        <div className="space-y-2">
                            <Link href="/" className="block text-gray-600 hover:text-blue-600 transition font-light">Home</Link>
                            <Link href="/portfolio" className="block text-gray-600 hover:text-blue-600 transition font-light">Portfolio</Link>
                            <Link href="/about" className="block text-gray-600 hover:text-blue-600 transition font-light">About</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-gray-800 font-medium mb-4">Services</h4>
                        <div className="space-y-2">
                            <Link href="/services" className="block text-gray-600 hover:text-blue-600 transition font-light">All Services</Link>
                            <Link href="/contact" className="block text-gray-600 hover:text-blue-600 transition font-light">Get Quote</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-gray-800 font-medium mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-blue-600 transition">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" /></svg>
                            </a>
                            <a href="#" className="text-gray-400 hover:text-blue-600 transition">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-blue-100 mt-12 pt-8 text-center text-gray-500 font-light">
                    <p>&copy; 2026 Artist Two. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
