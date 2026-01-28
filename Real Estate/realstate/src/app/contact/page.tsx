export default function Contact() {
    return (
        <div className="min-h-screen bg-gray-50">
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-slate-900">Contact Us</h1>
                        <p className="text-2xl text-gray-600">Schedule your private viewing</p>
                    </div>
                    <div className="bg-white rounded-lg shadow-2xl p-8">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-500" placeholder="Your name" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-500" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Phone</label>
                                <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-500" placeholder="+1 (555) 123-4567" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Message</label>
                                <textarea rows={6} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-500" placeholder="Tell us about your property needs..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-amber-500 text-slate-900 px-8 py-4 font-bold hover:bg-amber-600 transition">SEND MESSAGE</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
