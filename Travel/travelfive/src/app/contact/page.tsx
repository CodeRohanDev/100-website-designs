export default function Contact() {
    return (
        <div className="min-h-screen bg-stone-100">
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-serif font-bold mb-4 text-stone-900">Contact Us</h1>
                        <p className="text-2xl text-stone-600">Begin your historical journey</p>
                    </div>
                    <div className="bg-stone-900 border-4 border-amber-600 p-8">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-amber-500 font-bold mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 border-2 border-amber-600 bg-stone-800 text-amber-100 focus:outline-none focus:border-amber-500" placeholder="Your name" />
                            </div>
                            <div>
                                <label className="block text-amber-500 font-bold mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 border-2 border-amber-600 bg-stone-800 text-amber-100 focus:outline-none focus:border-amber-500" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-amber-500 font-bold mb-2">Interested In</label>
                                <select className="w-full px-4 py-3 border-2 border-amber-600 bg-stone-800 text-amber-100 focus:outline-none focus:border-amber-500">
                                    <option>Select a tour</option>
                                    <option>Classical Rome & Greece</option>
                                    <option>Mysteries of Egypt</option>
                                    <option>Inca Empire Trail</option>
                                    <option>Medieval Europe</option>
                                    <option>Viking Saga</option>
                                    <option>Ancient Athens</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-amber-500 font-bold mb-2">Message</label>
                                <textarea rows={6} className="w-full px-4 py-3 border-2 border-amber-600 bg-stone-800 text-amber-100 focus:outline-none focus:border-amber-500" placeholder="Tell us about your historical interests..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-amber-600 text-stone-900 px-8 py-4 font-bold hover:bg-amber-700 transition border-2 border-amber-600">
                                SEND INQUIRY 🏛️
                            </button>
                        </form>
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-4xl mb-2">📧</div>
                                <p className="font-bold text-amber-500">Email</p>
                                <p className="text-stone-400">heritage@routes.com</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">📞</div>
                                <p className="font-bold text-amber-500">Phone</p>
                                <p className="text-stone-400">+1 (555) HISTORY</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">🏛️</div>
                                <p className="font-bold text-amber-500">Office</p>
                                <p className="text-stone-400">321 Museum Lane</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
