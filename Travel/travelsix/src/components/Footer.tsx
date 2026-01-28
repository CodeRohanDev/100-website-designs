import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent mb-4">💻 Nomad Hub</h3>
                        <p className="text-gray-400">
                            Work remotely from anywhere. Live the digital nomad lifestyle.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-indigo-400">Explore</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-indigo-400">Home</Link></li>
                            <li><Link href="/destinations" className="text-gray-400 hover:text-indigo-400">Destinations</Link></li>
                            <li><Link href="/tours" className="text-gray-400 hover:text-indigo-400">Programs</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-indigo-400">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-indigo-400">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>💌 hello@nomadhub.com</li>
                            <li>📱 +1 (555) NOMAD-GO</li>
                            <li>🌐 Work from anywhere</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-indigo-400">Community</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-indigo-400">Slack</a>
                            <a href="#" className="text-gray-400 hover:text-indigo-400">Discord</a>
                            <a href="#" className="text-gray-400 hover:text-indigo-400">LinkedIn</a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; 2026 Nomad Hub. Work from paradise. 💻🌴</p>
                </div>
            </div>
        </footer>
    );
}
