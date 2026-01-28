import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-red-600 to-blue-900">
                <Image src="https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=1920&q=80" alt="Contact" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Schedule your cardiac consultation</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Schedule Consultation</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Preferred Date</label>
                                    <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Type of Consultation</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none">
                                        <option>New Patient Consultation</option>
                                        <option>Follow-up Appointment</option>
                                        <option>Second Opinion</option>
                                        <option>Cardiac Screening</option>
                                        <option>Emergency Consultation</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Symptoms or Concerns</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none" placeholder="Please describe your symptoms or reason for consultation..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-red-600 text-white py-4 text-lg font-bold rounded-full hover:bg-red-700 transition">
                                    SUBMIT CONSULTATION REQUEST
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-gradient-to-br from-red-50 to-blue-50 p-8 rounded-xl shadow-lg mb-8 border-t-4 border-red-600">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                                    <span className="text-4xl">❤️</span>
                                    HeartCare Cardiology
                                </h3>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-bold text-red-600 mb-2">Address</h4>
                                        <p>456 Heart Avenue<br />Los Angeles, CA 90001</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-red-600 mb-2">Phone</h4>
                                        <p>(310) 555-HEART (4327)</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-red-600 mb-2">Email</h4>
                                        <p>info@heartcarecardiology.com</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-red-600 mb-2">Office Hours</h4>
                                        <p>Monday - Friday: 7:00 AM - 7:00 PM<br />Saturday: 8:00 AM - 4:00 PM<br />Sunday: Emergency Only</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-red-600 to-blue-900 text-white p-8 rounded-xl">
                                <h3 className="text-2xl font-bold mb-4">⚠️ Cardiac Emergency?</h3>
                                <p className="text-lg mb-4">If you are experiencing chest pain, shortness of breath, or other cardiac emergency symptoms, call 911 immediately.</p>
                                <p className="text-lg">For urgent cardiac concerns, call our 24/7 emergency line: (310) 555-9911</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
