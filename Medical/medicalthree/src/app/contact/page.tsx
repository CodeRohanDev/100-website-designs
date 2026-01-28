import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-purple-600 to-orange-500">
                <Image src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80" alt="Contact" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Contact Us</h1>
                        <p className="text-2xl">Schedule your child's appointment</p>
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
                                        <label className="block text-gray-700 font-semibold mb-2">Parent/Guardian Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-purple-300 rounded-2xl focus:border-purple-600 focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">Child's Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-purple-300 rounded-2xl focus:border-purple-600 focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-purple-300 rounded-2xl focus:border-purple-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-purple-300 rounded-2xl focus:border-purple-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Child's Age</label>
                                    <input type="text" className="w-full px-4 py-3 border-2 border-purple-300 rounded-2xl focus:border-purple-600 focus:outline-none" placeholder="e.g., 5 years old" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Preferred Date</label>
                                    <input type="date" className="w-full px-4 py-3 border-2 border-purple-300 rounded-2xl focus:border-purple-600 focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Type of Visit</label>
                                    <select className="w-full px-4 py-3 border-2 border-purple-300 rounded-2xl focus:border-purple-600 focus:outline-none">
                                        <option>Well-Child Checkup</option>
                                        <option>Sick Visit</option>
                                        <option>Physical Exam</option>
                                        <option>Vaccination</option>
                                        <option>New Patient</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Additional Notes</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-purple-300 rounded-2xl focus:border-purple-600 focus:outline-none" placeholder="Any concerns or questions?"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-orange-500 text-white py-4 text-lg font-bold rounded-full hover:shadow-xl transition">
                                    SUBMIT APPOINTMENT REQUEST
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="bg-gradient-to-br from-purple-50 to-orange-50 p-8 rounded-3xl shadow-lg mb-8">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                                    <span className="text-4xl">🌟</span>
                                    Bright Kids Pediatric Center
                                </h3>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-bold text-purple-600 mb-2">Address</h4>
                                        <p>789 Rainbow Lane<br />Seattle, WA 98101</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-purple-600 mb-2">Phone</h4>
                                        <p>(206) 555-KIDS (5437)</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-purple-600 mb-2">Email</h4>
                                        <p>hello@brightkidspediatrics.com</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-purple-600 mb-2">Office Hours</h4>
                                        <p>Monday - Friday: 8:00 AM - 6:00 PM<br />Saturday: 9:00 AM - 3:00 PM<br />Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-purple-600 to-orange-500 text-white p-8 rounded-3xl">
                                <h3 className="text-2xl font-bold mb-4">🎈 New Patients Welcome!</h3>
                                <p className="text-lg mb-4">We're accepting new patients of all ages, from newborns to teenagers.</p>
                                <p className="text-lg">Same-day sick visits available! Call us for urgent appointments.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
