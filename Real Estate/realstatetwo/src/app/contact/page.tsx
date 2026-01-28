export default function Contact() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-orange-50">
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">Let's Get Started!</h1>
                        <p className="text-2xl text-gray-600">Your journey to homeownership begins here</p>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl p-8">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:outline-none focus:border-teal-500" placeholder="Your name" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:outline-none focus:border-teal-500" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Phone</label>
                                <input type="tel" className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:outline-none focus:border-teal-500" placeholder="+1 (555) 123-4567" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Budget Range</label>
                                <select className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:outline-none focus:border-teal-500">
                                    <option>Select your budget</option>
                                    <option>$200K - $250K</option>
                                    <option>$250K - $300K</option>
                                    <option>$300K - $350K</option>
                                    <option>$350K+</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Message</label>
                                <textarea rows={6} className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:outline-none focus:border-teal-500" placeholder="Tell us about your home search..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-gradient-to-r from-teal-600 to-orange-500 text-white px-8 py-4 rounded-full hover:shadow-lg transition font-bold text-lg">
                                Send Message 🏡
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
