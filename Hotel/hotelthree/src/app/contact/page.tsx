import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-emerald-900">
                <Image src="https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=1920&q=80" alt="Contact" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Plan your mountain escape</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Make a Reservation</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none" />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Check-In</label>
                                        <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Check-Out</label>
                                        <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Room Type</label>
                                        <select className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none">
                                            <option>Cozy Mountain Room</option>
                                            <option>Mountain View Suite</option>
                                            <option>Alpine Chalet</option>
                                            <option>Summit Penthouse</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Guests</label>
                                        <select className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none">
                                            <option>1 Guest</option>
                                            <option>2 Guests</option>
                                            <option>3 Guests</option>
                                            <option>4+ Guests</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Special Requests</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-emerald-600 focus:outline-none"></textarea>
                                </div>

                                <button type="submit" className="w-full bg-emerald-700 text-white py-4 text-lg font-bold rounded hover:bg-emerald-800 transition">
                                    SUBMIT RESERVATION REQUEST
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900">⛰️ Alpine Summit Lodge</h3>

                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-bold text-emerald-700 mb-2">Address</h4>
                                        <p>1000 Summit Drive<br />Aspen, CO 81611</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-emerald-700 mb-2">Phone</h4>
                                        <p>(970) 555-ALPS (2577)</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-emerald-700 mb-2">Email</h4>
                                        <p>reservations@alpinesummit.com</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-emerald-700 mb-2">Front Desk Hours</h4>
                                        <p>24 Hours / 7 Days a Week</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-emerald-700 mb-2">Concierge Hours</h4>
                                        <p>Daily: 7:00 AM - 10:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-amber-600 text-white p-8 rounded-lg">
                                <h3 className="text-2xl font-bold mb-4">Winter Season Special</h3>
                                <p className="text-lg mb-4">Book 3+ nights and receive:</p>
                                <ul className="space-y-2">
                                    <li>✓ Complimentary lift tickets</li>
                                    <li>✓ Free ski equipment rental</li>
                                    <li>✓ Daily breakfast included</li>
                                    <li>✓ 20% off spa services</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
