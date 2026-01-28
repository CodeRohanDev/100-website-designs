export default function Contact() {
    return (
        <div className="min-h-screen bg-slate-50">
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-blue-950">Contact Us</h1>
                        <p className="text-2xl text-gray-600">Let's plan your luxury cruise</p>
                    </div>
                    <div className="bg-white rounded-lg shadow-2xl p-8">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:outline-none focus:border-cyan-500" placeholder="Your name" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:outline-none focus:border-cyan-500" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Preferred Destination</label>
                                <select className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:outline-none focus:border-cyan-500">
                                    <option>Select a destination</option>
                                    <option>Caribbean</option>
                                    <option>Mediterranean</option>
                                    <option>Northern Europe</option>
                                    <option>Asia</option>
                                    <option>Alaska</option>
                                    <option>South Pacific</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Message</label>
                                <textarea rows={6} className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:outline-none focus:border-cyan-500" placeholder="Tell us about your dream cruise..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 font-bold hover:shadow-lg transition">
                                SEND MESSAGE ⚓
                            </button>
                        </form>
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-4xl mb-2">🌊</div>
                                <p className="font-bold text-blue-950">Email</p>
                                <p className="text-gray-600">info@oceanodyssey.com</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">📞</div>
                                <p className="font-bold text-blue-950">Phone</p>
                                <p className="text-gray-600">+1 (555) CRUISE-ME</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">⚓</div>
                                <p className="font-bold text-blue-950">Address</p>
                                <p className="text-gray-600">789 Harbor Drive</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
