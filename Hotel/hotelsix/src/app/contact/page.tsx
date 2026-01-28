import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20 bg-amber-50">
            <section className="relative h-96 bg-red-950">
                <Image src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80" alt="Contact" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Reserve your historic experience</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Make a Reservation</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Check-In</label>
                                        <input type="date" className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Check-Out</label>
                                        <input type="date" className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Room Type</label>
                                        <select className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none">
                                            <option>Heritage Room</option>
                                            <option>Victorian Suite</option>
                                            <option>Presidential Suite</option>
                                            <option>Manor Penthouse</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Guests</label>
                                        <select className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none">
                                            <option>1 Guest</option>
                                            <option>2 Guests</option>
                                            <option>3 Guests</option>
                                            <option>4+ Guests</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Special Requests</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-amber-300 rounded focus:border-amber-500 focus:outline-none"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-amber-500 text-red-950 py-4 text-lg font-bold rounded hover:bg-amber-400 transition">
                                    SUBMIT RESERVATION
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-white p-8 rounded-lg shadow-xl mb-8 border-2 border-amber-200">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900">THE HERITAGE MANOR</h3>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-bold text-red-800 mb-2">Address</h4>
                                        <p>100 Beacon Street<br />Boston, MA 02108</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-red-800 mb-2">Phone</h4>
                                        <p>(617) 555-MANOR (6266)</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-red-800 mb-2">Email</h4>
                                        <p>reservations@heritagemanor.com</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-red-800 mb-2">Front Desk Hours</h4>
                                        <p>24 Hours / 7 Days a Week</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-red-800 mb-2">Concierge Hours</h4>
                                        <p>Daily: 7:00 AM - 11:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-red-950 text-white p-8 rounded-lg">
                                <h3 className="text-2xl font-bold mb-4">Historic Boston Package</h3>
                                <p className="text-lg mb-4">Book 3+ nights and receive:</p>
                                <ul className="space-y-2">
                                    <li>✓ Complimentary afternoon tea</li>
                                    <li>✓ Mansion history tour</li>
                                    <li>✓ Theater district tickets</li>
                                    <li>✓ Welcome champagne</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
