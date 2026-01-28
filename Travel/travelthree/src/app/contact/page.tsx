export default function Contact() {
    return (
        <div className="min-h-screen bg-stone-50">
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-emerald-900">Contact Us</h1>
                        <p className="text-2xl text-gray-600">Start your sustainable journey today</p>
                    </div>
                    <div className="bg-white rounded-lg shadow-2xl p-8">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500" placeholder="Your name" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Interested In</label>
                                <select className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500">
                                    <option>Select a destination</option>
                                    <option>Costa Rica</option>
                                    <option>Norway</option>
                                    <option>New Zealand</option>
                                    <option>Kenya</option>
                                    <option>Iceland</option>
                                    <option>Peru</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Message</label>
                                <textarea rows={6} className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500" placeholder="Tell us about your eco-travel plans..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-emerald-700 text-white px-8 py-4 font-bold hover:bg-emerald-800 transition">
                                SEND MESSAGE 🌿
                            </button>
                        </form>
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-4xl mb-2">🌍</div>
                                <p className="font-bold text-emerald-900">Email</p>
                                <p className="text-gray-600">eco@voyage.com</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">📞</div>
                                <p className="font-bold text-emerald-900">Phone</p>
                                <p className="text-gray-600">+1 (555) ECO-TRIP</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">♻️</div>
                                <p className="font-bold text-emerald-900">Certified</p>
                                <p className="text-gray-600">100% Carbon Neutral</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
