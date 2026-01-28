import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen bg-stone-50 pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80" alt="Contact" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-950/80 to-amber-900/40"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">Contact <span className="text-amber-400">Us</span></h1>
                    <p className="text-xl text-amber-100">Let's find your perfect property</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-stone-100 p-10 shadow-xl">
                            <h2 className="text-4xl font-bold mb-6 text-amber-950">Get In Touch</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-stone-300 focus:outline-none focus:border-amber-600" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-stone-300 focus:outline-none focus:border-amber-600" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-stone-300 focus:outline-none focus:border-amber-600" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-stone-300 focus:outline-none focus:border-amber-600" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Property Type</label>
                                    <select className="w-full px-4 py-3 border-2 border-stone-300 focus:outline-none focus:border-amber-600">
                                        <option>Cattle Ranch</option>
                                        <option>Horse Farm</option>
                                        <option>Hunting Land</option>
                                        <option>Crop Farm</option>
                                        <option>Recreational Property</option>
                                        <option>Not Sure Yet</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Desired Acreage</label>
                                    <select className="w-full px-4 py-3 border-2 border-stone-300 focus:outline-none focus:border-amber-600">
                                        <option>Under 100 Acres</option>
                                        <option>100-500 Acres</option>
                                        <option>500-1,000 Acres</option>
                                        <option>1,000+ Acres</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Budget Range</label>
                                    <select className="w-full px-4 py-3 border-2 border-stone-300 focus:outline-none focus:border-amber-600">
                                        <option>Under $1M</option>
                                        <option>$1M - $3M</option>
                                        <option>$3M - $5M</option>
                                        <option>$5M+</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Message</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-stone-300 focus:outline-none focus:border-amber-600"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-amber-600 text-white px-8 py-4 hover:bg-amber-700 transition font-bold text-lg">
                                    SEND MESSAGE
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-amber-900 p-10 shadow-xl mb-8 text-white">
                                <h3 className="text-3xl font-bold mb-6">Contact Information</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">📍</span>
                                        <div>
                                            <div className="font-bold mb-1">Main Office</div>
                                            <div className="text-amber-200">1234 Ranch Road</div>
                                            <div className="text-amber-200">Bozeman, MT 59715</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">📞</span>
                                        <div>
                                            <div className="font-bold mb-1">Phone</div>
                                            <div className="text-amber-200">+1 (555) RANCH-1</div>
                                            <div className="text-amber-200">+1 (555) 726-2241</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">✉️</span>
                                        <div>
                                            <div className="font-bold mb-1">Email</div>
                                            <div className="text-amber-200">info@ranchandland.com</div>
                                            <div className="text-amber-200">sales@ranchandland.com</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">🕐</span>
                                        <div>
                                            <div className="font-bold mb-1">Office Hours</div>
                                            <div className="text-amber-200">Monday - Friday: 8:00 AM - 6:00 PM</div>
                                            <div className="text-amber-200">Saturday: 9:00 AM - 4:00 PM</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">🤠</span>
                                        <div>
                                            <div className="font-bold mb-1">Property Visits</div>
                                            <div className="text-amber-200">Available 7 days a week</div>
                                            <div className="text-amber-200">by appointment</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-stone-100 p-10 shadow-xl">
                                <h3 className="text-3xl font-bold mb-6 text-amber-950">Why Choose Us</h3>
                                <ul className="space-y-4">
                                    {[
                                        "30+ years rural real estate experience",
                                        "250+ properties currently listed",
                                        "500,000+ acres sold",
                                        "Expert knowledge of land and water rights",
                                        "Personal service from landowners",
                                        "Honest valuations and advice",
                                        "Full support through closing",
                                        "Deep regional expertise"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start">
                                            <span className="text-amber-700 mr-3 text-xl">✓</span>
                                            <span className="text-stone-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Regional Offices */}
            <section className="py-20 bg-stone-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-6xl font-bold mb-4 text-amber-950">Regional Offices</h2>
                        <p className="text-xl text-stone-600">Serving rural America</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                            { state: "Montana", city: "Bozeman", phone: "(555) 726-2241" },
                            { state: "Texas", city: "Fort Worth", phone: "(555) 726-2242" },
                            { state: "Wyoming", city: "Jackson", phone: "(555) 726-2243" },
                            { state: "Colorado", city: "Denver", phone: "(555) 726-2244" },
                            { state: "Kentucky", city: "Lexington", phone: "(555) 726-2245" },
                            { state: "Tennessee", city: "Nashville", phone: "(555) 726-2246" }
                        ].map((office, i) => (
                            <div key={i} className="bg-white p-6 shadow-lg hover:shadow-xl transition">
                                <div className="text-3xl mb-2">🏢</div>
                                <div className="text-xl font-bold text-amber-950 mb-1">{office.state}</div>
                                <div className="text-stone-600 mb-1">{office.city}</div>
                                <div className="text-amber-700 font-semibold">{office.phone}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-6xl font-bold mb-4 text-amber-950">Common Questions</h2>
                        <p className="text-xl text-stone-600">What buyers ask us</p>
                    </div>
                    <div className="space-y-6">
                        {[
                            { q: "Do you only sell large ranches?", a: "No, we handle properties from 40 acres to 10,000+ acres. Whether you want a small hobby farm or a working cattle ranch, we can help." },
                            { q: "What about water rights?", a: "Water rights are crucial in the West. We thoroughly research and explain all water rights, wells, ponds, and creek access for every property." },
                            { q: "Can you help with financing?", a: "Yes, we work with agricultural lenders who specialize in ranch and farm financing. We can connect you with the right lender for your situation." },
                            { q: "Do you handle out-of-state buyers?", a: "Absolutely. Many of our clients are relocating from urban areas. We provide virtual tours and detailed property information to help you make informed decisions." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-stone-100 p-6 shadow-lg">
                                <h3 className="text-xl font-bold text-amber-950 mb-2">{faq.q}</h3>
                                <p className="text-stone-600">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-amber-900">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-bold text-white mb-6">Ready to Find Your Land?</h2>
                    <p className="text-xl text-amber-200 mb-8">Let's start the conversation today</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:+15557262241" className="bg-amber-600 text-white px-10 py-4 font-bold hover:bg-amber-700 transition text-lg">
                            📞 CALL NOW
                        </a>
                        <a href="mailto:info@ranchandland.com" className="bg-white text-amber-900 px-10 py-4 font-bold hover:bg-amber-50 transition text-lg">
                            ✉️ EMAIL US
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
