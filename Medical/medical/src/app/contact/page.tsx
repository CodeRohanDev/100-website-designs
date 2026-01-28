import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-sky-600">
                <Image src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80" alt="Contact" fill className="object-cover opacity-30" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Schedule your appointment today</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Book an Appointment</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Preferred Date</label>
                                    <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Reason for Visit</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none">
                                        <option>Annual Checkup</option>
                                        <option>Sick Visit</option>
                                        <option>Follow-up</option>
                                        <option>New Patient</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Additional Notes</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-sky-600 text-white py-4 text-lg font-bold rounded-full hover:bg-sky-700 transition">
                                    SUBMIT APPOINTMENT REQUEST
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-sky-50 p-8 rounded-xl shadow-lg mb-8">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900">HealthCare Plus Medical Center</h3>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-bold text-sky-600 mb-2">Address</h4>
                                        <p>123 Medical Plaza<br />New York, NY 10001</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sky-600 mb-2">Phone</h4>
                                        <p>(212) 555-CARE (2273)</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sky-600 mb-2">Email</h4>
                                        <p>info@healthcareplus.com</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sky-600 mb-2">Office Hours</h4>
                                        <p>Monday - Friday: 8:00 AM - 6:00 PM<br />Saturday: 9:00 AM - 2:00 PM<br />Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-sky-600 text-white p-8 rounded-xl">
                                <h3 className="text-2xl font-bold mb-4">Emergency?</h3>
                                <p className="text-lg mb-4">For medical emergencies, please call 911 or visit your nearest emergency room.</p>
                                <p className="text-lg">For urgent care needs, call our office at (212) 555-CARE</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
