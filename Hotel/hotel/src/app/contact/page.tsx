import Link from "next/link";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 flex items-center bg-gradient-to-r from-slate-900 to-slate-700">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl font-bold mb-4">Contact & Reservations</h1>
                    <p className="text-2xl">We're here to assist you</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Get In Touch</h2>

                            <div className="space-y-8">
                                <div className="border-l-4 border-amber-600 pl-6">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">Reservations</h3>
                                    <p className="text-2xl text-amber-600 font-bold mb-2">(212) 555-GRAND</p>
                                    <p className="text-gray-700">reservations@grandmeridian.com</p>
                                </div>

                                <div className="border-l-4 border-amber-600 pl-6">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">Address</h3>
                                    <p className="text-gray-700">The Grand Meridian Hotel</p>
                                    <p className="text-gray-700">123 Fifth Avenue</p>
                                    <p className="text-gray-700">New York, NY 10001</p>
                                </div>

                                <div className="border-l-4 border-amber-600 pl-6">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">Hours</h3>
                                    <p className="text-gray-700">Front Desk: 24/7</p>
                                    <p className="text-gray-700">Concierge: 24/7</p>
                                    <p className="text-gray-700">Check-in: 3:00 PM</p>
                                    <p className="text-gray-700">Check-out: 12:00 PM</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-8">
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Book Your Stay</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Full Name</label>
                                    <input type="text" className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 outline-none" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 outline-none" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 outline-none" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Check-in</label>
                                        <input type="date" className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 outline-none" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Check-out</label>
                                        <input type="date" className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 outline-none" required />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Room Type</label>
                                    <select className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 outline-none">
                                        <option>Deluxe Room</option>
                                        <option>Executive Suite</option>
                                        <option>Presidential Suite</option>
                                        <option>Penthouse Suite</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Special Requests</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 outline-none"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-amber-600 text-white px-8 py-4 font-bold hover:bg-amber-700 transition">
                                    SUBMIT RESERVATION REQUEST
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
