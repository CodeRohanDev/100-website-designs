import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-sky-600">
                <Image src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80" alt="About" fill className="object-cover opacity-30" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">About Us</h1>
                        <p className="text-2xl">Committed to your family's health</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
                            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                                At HealthCare Plus, we are dedicated to providing comprehensive, compassionate medical care to families in our community. Our experienced team of physicians and staff work together to ensure every patient receives personalized attention and the highest quality care.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We believe in building long-term relationships with our patients, focusing on preventive care and wellness to help you and your family live healthier lives.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80" alt="Medical Team" fill className="object-cover" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            { number: "15+", label: "Years Serving Community" },
                            { number: "10,000+", label: "Patients Treated" },
                            { number: "4", label: "Board-Certified Physicians" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center p-8 bg-sky-50 rounded-xl shadow-lg">
                                <div className="text-5xl font-bold text-sky-600 mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-sky-600 text-white p-12 rounded-xl text-center">
                        <h2 className="text-4xl font-bold mb-4">Join Our Patient Family</h2>
                        <p className="text-xl mb-8">Experience the HealthCare Plus difference</p>
                        <Link href="/contact" className="inline-block bg-white text-sky-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">SCHEDULE APPOINTMENT</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
