import Link from "next/link";

export default function Contact() {
    return (
        <div className="min-h-screen bg-white">
            <section className="relative h-[60vh] flex items-center bg-gradient-to-r from-blue-900 to-red-900">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl md:text-7xl font-black mb-6">CONTACT US NOW</h1>
                    <p className="text-3xl max-w-3xl font-bold">24/7 • FREE CONSULTATION • NO FEES UNLESS WE WIN</p>
                </div>
            </section>

            <section className="bg-red-600 py-10">
                <div className="max-w-7xl mx-auto px-4 text-center text-white">
                    <p className="text-3xl font-black mb-4">CALL NOW FOR FREE CONSULTATION</p>
                    <a href="tel:5559462273" className="text-6xl font-black hover:text-blue-200 transition">(555) WIN-CASE</a>
                    <p className="text-2xl mt-4 font-bold">(555) 946-2273</p>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <div className="bg-white p-8 border-l-4 border-blue-800 shadow-lg">
                                <h3 className="text-3xl font-black mb-4 text-blue-900">OFFICE LOCATION</h3>
                                <p className="text-xl font-bold mb-2">Victory Legal</p>
                                <p className="text-gray-700 text-lg">789 Justice Boulevard</p>
                                <p className="text-gray-700 text-lg">Los Angeles, CA 90012</p>
                            </div>

                            <div className="bg-white p-8 border-l-4 border-red-600 shadow-lg">
                                <h3 className="text-3xl font-black mb-4 text-red-700">24/7 CONTACT</h3>
                                <a href="tel:5559462273" className="text-3xl font-black hover:text-red-700 transition block mb-2">(555) WIN-CASE</a>
                                <a href="mailto:win@victorylegal.com" className="text-lg hover:text-red-600 transition block">win@victorylegal.com</a>
                                <p className="text-gray-600 mt-4 font-bold">We answer 24/7 - Call anytime!</p>
                            </div>
                        </div>

                        <div className="bg-white p-10 border-l-4 border-blue-800 shadow-xl">
                            <h2 className="text-4xl font-black mb-8 text-gray-900">FREE CASE EVALUATION</h2>
                            <form className="space-y-6">
                                <input type="text" placeholder="Your Name *" className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-800 outline-none font-medium" required />
                                <input type="tel" placeholder="Phone Number *" className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-800 outline-none font-medium" required />
                                <input type="email" placeholder="Email *" className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-800 outline-none font-medium" required />
                                <select className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-800 outline-none font-medium">
                                    <option>Type of Injury *</option>
                                    <option>Car Accident</option>
                                    <option>Truck Accident</option>
                                    <option>Motorcycle Accident</option>
                                    <option>Slip & Fall</option>
                                    <option>Medical Malpractice</option>
                                    <option>Wrongful Death</option>
                                    <option>Other</option>
                                </select>
                                <textarea rows={6} placeholder="Tell us what happened..." className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-800 outline-none font-medium" required></textarea>
                                <button type="submit" className="w-full bg-red-600 text-white px-8 py-4 font-black hover:bg-red-700 transition text-xl">
                                    GET FREE CONSULTATION
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-blue-900 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-black mb-6">DON'T WAIT. CALL NOW.</h2>
                    <p className="text-3xl mb-10 font-bold">EVERY MINUTE COUNTS</p>
                    <a href="tel:5559462273" className="inline-block bg-red-600 text-white px-16 py-6 font-black hover:bg-red-700 transition text-3xl">(555) WIN-CASE</a>
                </div>
            </section>
        </div>
    );
}
