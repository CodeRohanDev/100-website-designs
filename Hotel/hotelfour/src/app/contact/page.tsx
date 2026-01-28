import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-orange-900">
                <Image src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80" alt="Contact" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Begin your wellness journey</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Book Your Retreat</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none" />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Check-In</label>
                                        <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Check-Out</label>
                                        <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Room Type</label>
                                        <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none">
                                            <option>Desert View Room</option>
                                            <option>Cactus Garden Suite</option>
                                            <option>Spa Villa</option>
                                            <option>Wellness Retreat Suite</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Guests</label>
                                        <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none">
                                            <option>1 Guest</option>
                                            <option>2 Guests</option>
                                            <option>3 Guests</option>
                                            <option>4+ Guests</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Wellness Interests</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-600 focus:outline-none" placeholder="Tell us about your wellness goals..."></textarea>
                                </div>

                                <button type="submit" className="w-full bg-orange-700 text-white py-4 text-lg font-bold rounded-full hover:bg-orange-800 transition">
                                    SUBMIT RESERVATION
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-white p-8 rounded-xl shadow-lg mb-8">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900">🌵 Desert Mirage Resort</h3>

                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-bold text-orange-700 mb-2">Address</h4>
                                        <p>5000 Desert Vista Road<br />Scottsdale, AZ 85251</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-orange-700 mb-2">Phone</h4>
                                        <p>(480) 555-OASIS (6274)</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-orange-700 mb-2">Email</h4>
                                        <p>wellness@desertmirage.com</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-orange-700 mb-2">Reception Hours</h4>
                                        <p>24 Hours / 7 Days a Week</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-orange-700 mb-2">Spa Hours</h4>
                                        <p>Daily: 8:00 AM - 8:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-orange-700 to-amber-600 text-white p-8 rounded-xl">
                                <h3 className="text-2xl font-bold mb-4">Wellness Package Special</h3>
                                <p className="text-lg mb-4">Book 4+ nights and receive:</p>
                                <ul className="space-y-2">
                                    <li>✓ Daily spa treatment</li>
                                    <li>✓ Unlimited yoga classes</li>
                                    <li>✓ Wellness consultation</li>
                                    <li>✓ Healthy breakfast daily</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
