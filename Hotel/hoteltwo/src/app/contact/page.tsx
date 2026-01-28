import Link from "next/link";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 flex items-center bg-gradient-to-r from-cyan-600 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                    <p className="text-2xl">Plan your perfect beach vacation</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Get In Touch</h2>

                            <div className="space-y-8">
                                <div className="bg-gradient-to-br from-cyan-50 to-orange-50 p-6 rounded-xl">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">Reservations</h3>
                                    <p className="text-2xl text-cyan-600 font-bold mb-2">(305) 555-BEACH</p>
                                    <p className="text-gray-700">paradise@seasideresort.com</p>
                                </div>

                                <div className="bg-gradient-to-br from-cyan-50 to-orange-50 p-6 rounded-xl">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">Address</h3>
                                    <p className="text-gray-700">Seaside Paradise Resort</p>
                                    <p className="text-gray-700">456 Ocean Drive</p>
                                    <p className="text-gray-700">Miami Beach, FL 33139</p>
                                </div>

                                <div className="bg-gradient-to-br from-cyan-50 to-orange-50 p-6 rounded-xl">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">Hours</h3>
                                    <p className="text-gray-700">Front Desk: 24/7</p>
                                    <p className="text-gray-700">Check-in: 4:00 PM</p>
                                    <p className="text-gray-700">Check-out: 11:00 AM</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-cyan-50 to-orange-50 p-8 rounded-2xl">
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Book Your Stay</h2>
                            <form className="space-y-6">
                                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:border-cyan-500 outline-none" required />
                                <input type="email" placeholder="Email" className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:border-cyan-500 outline-none" required />
                                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:border-cyan-500 outline-none" required />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="date" className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:border-cyan-500 outline-none" required />
                                    <input type="date" className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:border-cyan-500 outline-none" required />
                                </div>
                                <select className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:border-cyan-500 outline-none">
                                    <option>Garden View Room</option>
                                    <option>Ocean View Room</option>
                                    <option>Beachfront Suite</option>
                                    <option>Oceanfront Villa</option>
                                </select>
                                <textarea rows={4} placeholder="Special Requests" className="w-full px-4 py-3 border-2 border-cyan-200 rounded-lg focus:border-cyan-500 outline-none"></textarea>
                                <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-orange-500 text-white px-8 py-4 font-bold rounded-full hover:shadow-lg transition">SUBMIT RESERVATION</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
