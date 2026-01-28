export default function Contact() {
    return (
        <div className="min-h-screen bg-white">
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">Get Started</h1>
                        <p className="text-2xl text-gray-600">Apply to join our next cohort</p>
                    </div>
                    <div className="bg-gradient-to-br from-indigo-50 to-pink-50 rounded-3xl shadow-2xl p-8">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:border-indigo-500" placeholder="Your name" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:border-indigo-500" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Profession</label>
                                <input type="text" className="w-full px-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:border-indigo-500" placeholder="Developer, Designer, etc." />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Preferred Destination</label>
                                <select className="w-full px-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:border-indigo-500">
                                    <option>Select a destination</option>
                                    <option>Bali, Indonesia</option>
                                    <option>Lisbon, Portugal</option>
                                    <option>Medellín, Colombia</option>
                                    <option>Reykjavik, Iceland</option>
                                    <option>Chiang Mai, Thailand</option>
                                    <option>Barcelona, Spain</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Tell us about yourself</label>
                                <textarea rows={6} className="w-full px-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:border-indigo-500" placeholder="What do you do? Why do you want to be a digital nomad?"></textarea>
                            </div>
                            <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-8 py-4 rounded-full hover:shadow-lg transition font-bold text-lg">
                                Submit Application 💻
                            </button>
                        </form>
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-4xl mb-2">💌</div>
                                <p className="font-bold text-gray-900">Email</p>
                                <p className="text-gray-600">hello@nomadhub.com</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">📱</div>
                                <p className="font-bold text-gray-900">Phone</p>
                                <p className="text-gray-600">+1 (555) NOMAD-GO</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">💬</div>
                                <p className="font-bold text-gray-900">Community</p>
                                <p className="text-gray-600">Join our Slack</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
