export default function Contact() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-orange-50">
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">Get In Touch 📧</h1>
                        <p className="text-2xl text-gray-600">Let's plan your next adventure!</p>
                    </div>
                    <div className="bg-white rounded-3xl shadow-2xl p-8">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-500" placeholder="Your name" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-500" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Message</label>
                                <textarea rows={6} className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-500" placeholder="Tell us about your dream trip..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-orange-500 text-white px-8 py-4 rounded-full hover:shadow-lg transition font-bold text-lg">
                                Send Message 🚀
                            </button>
                        </form>
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-4xl mb-2">📧</div>
                                <p className="font-bold text-gray-900">Email</p>
                                <p className="text-gray-600">hello@nomadtrails.com</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">📱</div>
                                <p className="font-bold text-gray-900">Phone</p>
                                <p className="text-gray-600">+1 (555) 987-6543</p>
                            </div>
                            <div>
                                <div className="text-4xl mb-2">💬</div>
                                <p className="font-bold text-gray-900">Social</p>
                                <p className="text-gray-600">@nomadtrails</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
