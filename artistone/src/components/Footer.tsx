import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-orange-500/20">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold text-orange-500 mb-4">ARTIST<span className="text-white">ONE</span></h3>
                        <p className="text-gray-400">Creating stunning visual experiences through art and design.</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Quick Links</h4>
                        <div className="space-y-2">
                            <Link href="/" className="block text-gray-400 hover:text-orange-500 transition">Home</Link>
                            <Link href="/portfolio" className="block text-gray-400 hover:text-orange-500 transition">Portfolio</Link>
                            <Link href="/about" className="block text-gray-400 hover:text-orange-500 transition">About</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Services</h4>
                        <div className="space-y-2">
                            <Link href="/services" className="block text-gray-400 hover:text-orange-500 transition">All Services</Link>
                            <Link href="/contact" className="block text-gray-400 hover:text-orange-500 transition">Get Quote</Link>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-orange-500 transition text-2xl">📷</a>
                            <a href="#" className="text-gray-400 hover:text-orange-500 transition text-2xl">🎨</a>
                            <a href="#" className="text-gray-400 hover:text-orange-500 transition text-2xl">💼</a>
                            <a href="#" className="text-gray-400 hover:text-orange-500 transition text-2xl">🐦</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Artist One. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
