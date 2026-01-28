import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20 bg-gray-950">
            <section className="relative h-96 bg-gray-900">
                <Image src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80" alt="Contact" fill className="object-cover opacity-30" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Reserve your urban experience</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-950">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-white">Book Your Stay</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-300 font-semibold mb-2">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-300 font-semibold mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-300 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-300 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-300 font-semibold mb-2">Check-In</label>
                                        <input type="date" className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-300 font-semibold mb-2">Check-Out</label>
                                        <input type="date" className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-300 font-semibold mb-2">Room Type</label>
                                        <select className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none">
                                            <option>City View Room</option>
                                            <option>Skyline Suite</option>
                                            <option>Executive Suite</option>
                                            <option>Penthouse</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-gray-300 font-semibold mb-2">Guests</label>
                                        <select className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none">
                                            <option>1 Guest</option>
                                            <option>2 Guests</option>
                                            <option>3 Guests</option>
                                            <option>4+ Guests</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-300 font-semibold mb-2">Special Requests</label>
                                    <textarea rows={4} className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-blue-500 text-white py-4 text-lg font-bold rounded hover:bg-blue-600 transition">
                                    SUBMIT RESERVATION
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-gray-900 p-8 rounded-lg shadow-2xl mb-8 border border-gray-800">
                                <h3 className="text-3xl font-bold mb-6 text-white">SKYLINE METROPOLITAN</h3>
                                <div className="space-y-4 text-gray-300">
                                    <div>
                                        <h4 className="font-bold text-blue-400 mb-2">Address</h4>
                                        <p>100 N Michigan Avenue<br />Chicago, IL 60601</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-blue-400 mb-2">Phone</h4>
                                        <p>(312) 555-CITY (2489)</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-blue-400 mb-2">Email</h4>
                                        <p>reservations@skylinemetro.com</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-blue-400 mb-2">Front Desk</h4>
                                        <p>24 Hours / 7 Days a Week</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-600 text-white p-8 rounded-lg">
                                <h3 className="text-2xl font-bold mb-4">Business Traveler Special</h3>
                                <p className="text-lg mb-4">Book 5+ nights and receive:</p>
                                <ul className="space-y-2">
                                    <li>✓ Complimentary breakfast</li>
                                    <li>✓ Free parking</li>
                                    <li>✓ Meeting room access</li>
                                    <li>✓ Late checkout</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
