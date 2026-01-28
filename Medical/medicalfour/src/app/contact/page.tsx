import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-blue-900 to-teal-600">
                <Image src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80" alt="Contact" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Schedule your orthopedic consultation</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Schedule Appointment</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-teal-500 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-teal-500 focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-teal-500 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-teal-500 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Preferred Date</label>
                                    <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-teal-500 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Type of Injury/Condition</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-teal-500 focus:outline-none">
                                        <option>Sports Injury</option>
                                        <option>Joint Pain</option>
                                        <option>Back/Spine Pain</option>
                                        <option>Fracture/Trauma</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Describe Your Condition</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:border-teal-500 focus:outline-none" placeholder="Please describe your symptoms or injury..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-teal-600 text-white py-4 text-lg font-bold rounded hover:bg-teal-700 transition">
                                    SUBMIT APPOINTMENT REQUEST
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-8 rounded-lg shadow-lg mb-8 border-t-4 border-teal-500">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                                    <span className="text-4xl">🏃</span>
                                    ActiveLife Orthopedics
                                </h3>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-bold text-teal-600 mb-2">Address</h4>
                                        <p>321 Sports Drive<br />Denver, CO 80202</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-teal-600 mb-2">Phone</h4>
                                        <p>(303) 555-BONE (2663)</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-teal-600 mb-2">Email</h4>
                                        <p>info@activelifeortho.com</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-teal-600 mb-2">Office Hours</h4>
                                        <p>Monday - Friday: 7:00 AM - 7:00 PM<br />Saturday: 8:00 AM - 4:00 PM<br />Sunday: Emergency Only</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-blue-900 to-teal-600 text-white p-8 rounded-lg">
                                <h3 className="text-2xl font-bold mb-4">⚠️ Orthopedic Emergency?</h3>
                                <p className="text-lg mb-4">For severe fractures, dislocations, or traumatic injuries, call 911 or visit the nearest emergency room.</p>
                                <p className="text-lg">For urgent orthopedic concerns, call our 24/7 line: (303) 555-9911</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
