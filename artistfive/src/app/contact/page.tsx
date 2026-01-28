export default function Contact() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-r from-cyan-900 to-pink-900">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-black mb-6 uppercase tracking-tight">CONTACT</h1>
                    <p className="text-2xl text-gray-300 uppercase tracking-widest">Let's Connect</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20 bg-gradient-to-b from-black to-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div className="border-2 border-cyan-500 p-8 bg-black">
                            <h2 className="text-4xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 uppercase">
                                Send Message
                            </h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-cyan-400 font-bold mb-2 uppercase tracking-wide">Name</label>
                                    <input type="text" className="w-full px-4 py-3 bg-gray-900 border-2 border-cyan-500/30 focus:border-cyan-500 focus:outline-none text-white" placeholder="Your name" />
                                </div>
                                <div>
                                    <label className="block text-cyan-400 font-bold mb-2 uppercase tracking-wide">Email</label>
                                    <input type="email" className="w-full px-4 py-3 bg-gray-900 border-2 border-cyan-500/30 focus:border-cyan-500 focus:outline-none text-white" placeholder="your@email.com" />
                                </div>
                                <div>
                                    <label className="block text-cyan-400 font-bold mb-2 uppercase tracking-wide">Service</label>
                                    <select className="w-full px-4 py-3 bg-gray-900 border-2 border-cyan-500/30 focus:border-cyan-500 focus:outline-none text-white">
                                        <option>3D Art</option>
                                        <option>Digital Painting</option>
                                        <option>Concept Design</option>
                                        <option>NFT Art</option>
                                        <option>Motion Graphics</option>
                                        <option>Branding</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-cyan-400 font-bold mb-2 uppercase tracking-wide">Budget</label>
                                    <select className="w-full px-4 py-3 bg-gray-900 border-2 border-cyan-500/30 focus:border-cyan-500 focus:outline-none text-white">
                                        <option>Under $1,000</option>
                                        <option>$1,000 - $3,000</option>
                                        <option>$3,000 - $5,000</option>
                                        <option>$5,000 - $10,000</option>
                                        <option>$10,000+</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-cyan-400 font-bold mb-2 uppercase tracking-wide">Message</label>
                                    <textarea rows={5} className="w-full px-4 py-3 bg-gray-900 border-2 border-cyan-500/30 focus:border-cyan-500 focus:outline-none text-white" placeholder="Tell me about your project..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-8 py-4 text-xl font-black hover:shadow-lg hover:shadow-cyan-500/50 transition uppercase tracking-wide">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="border-2 border-pink-500 p-8 bg-gradient-to-br from-gray-900 to-black mb-8">
                                <h2 className="text-4xl font-black mb-8 text-pink-500 uppercase">Get In Touch</h2>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📧</span>
                                        <div>
                                            <h3 className="text-xl font-black mb-1 text-cyan-400 uppercase">Email</h3>
                                            <p className="text-gray-400">contact@cyberart.io</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📱</span>
                                        <div>
                                            <h3 className="text-xl font-black mb-1 text-cyan-400 uppercase">Phone</h3>
                                            <p className="text-gray-400">(555) 999-0000</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📍</span>
                                        <div>
                                            <h3 className="text-xl font-black mb-1 text-cyan-400 uppercase">Location</h3>
                                            <p className="text-gray-400">Digital Studio<br />Cyber District, CA 90001</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">⏰</span>
                                        <div>
                                            <h3 className="text-xl font-black mb-1 text-cyan-400 uppercase">Availability</h3>
                                            <p className="text-gray-400">24/7 Digital<br />Response within 24hrs</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-2 border-cyan-500/30 p-8 bg-black">
                                <h3 className="text-3xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 uppercase">
                                    Follow Me
                                </h3>
                                <div className="flex gap-4">
                                    <a href="#" className="w-16 h-16 border-2 border-cyan-500 flex items-center justify-center text-2xl hover:bg-cyan-500 hover:text-black transition">
                                        📷
                                    </a>
                                    <a href="#" className="w-16 h-16 border-2 border-pink-500 flex items-center justify-center text-2xl hover:bg-pink-500 hover:text-black transition">
                                        🎨
                                    </a>
                                    <a href="#" className="w-16 h-16 border-2 border-cyan-500 flex items-center justify-center text-2xl hover:bg-cyan-500 hover:text-black transition">
                                        💼
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-black border-t-2 border-cyan-500/30">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 uppercase">
                        FAQ
                    </h2>
                    <div className="space-y-6">
                        {[
                            { q: "HOW LONG DOES A PROJECT TAKE?", a: "Typically 1-3 weeks depending on complexity and scope." },
                            { q: "DO YOU WORK WITH INTERNATIONAL CLIENTS?", a: "Yes! I work with clients worldwide, all communication is digital." },
                            { q: "WHAT FILE FORMATS DO YOU PROVIDE?", a: "All standard formats: PNG, JPG, PSD, AI, and source files." },
                            { q: "DO YOU OFFER REVISIONS?", a: "Yes, all packages include revisions as specified." }
                        ].map((faq, i) => (
                            <div key={i} className="border-2 border-cyan-500/30 p-6 bg-gradient-to-r from-gray-900 to-black hover:border-pink-500 transition">
                                <h3 className="text-xl font-black text-cyan-400 mb-2 uppercase tracking-tight">{faq.q}</h3>
                                <p className="text-gray-400">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
