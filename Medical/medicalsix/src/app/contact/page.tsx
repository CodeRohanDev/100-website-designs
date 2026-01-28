import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-emerald-600 to-orange-600">
                <Image src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1920&q=80" alt="Contact" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Book your skin consultation</p>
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
                                        <input type="text" className="w-full px-4 py-3 border-2 border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Preferred Date</label>
                                    <input type="date" className="w-full px-4 py-3 border-2 border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Type of Service</label>
                                    <select className="w-full px-4 py-3 border-2 border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none">
                                        <option>Medical Dermatology</option>
                                        <option>Cosmetic Consultation</option>
                                        <option>Skin Cancer Screening</option>
                                        <option>Laser Treatment</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Skin Concerns</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-emerald-300 rounded-xl focus:border-emerald-600 focus:outline-none" placeholder="Describe your skin concerns..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-gradient-to-r from-emerald-600 to-orange-600 text-white py-4 text-lg font-bold rounded-full hover:shadow-xl transition">
                                    SUBMIT CONSULTATION REQUEST
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-gradient-to-br from-emerald-50 to-orange-50 p-8 rounded-xl shadow-lg mb-8">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                                    <span className="text-4xl">✨</span>
                                    ClearSkin Dermatology
                                </h3>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-bold text-emerald-600 mb-2">Address</h4>
                                        <p>888 Radiance Boulevard<br />San Diego, CA 92101</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-emerald-600 mb-2">Phone</h4>
                                        <p>(619) 555-SKIN (7546)</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-emerald-600 mb-2">Email</h4>
                                        <p>info@clearskinderm.com</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-emerald-600 mb-2">Office Hours</h4>
                                        <p>Monday - Friday: 8:00 AM - 6:00 PM<br />Saturday: 9:00 AM - 3:00 PM<br />Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-emerald-600 to-orange-600 text-white p-8 rounded-xl">
                                <h3 className="text-2xl font-bold mb-4">✨ New Patient Special</h3>
                                <p className="text-lg mb-4">Complimentary skin analysis with your first consultation!</p>
                                <p className="text-lg">Call us to schedule your appointment today.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
