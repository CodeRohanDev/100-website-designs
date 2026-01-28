import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-red-600 to-blue-900">
                <Image src="https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=1920&q=80" alt="About" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">About HeartCare</h1>
                        <p className="text-2xl">Leading the way in cardiovascular excellence</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
                            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                                HeartCare Cardiology Center is dedicated to providing world-class cardiovascular care through advanced technology, innovative treatments, and compassionate service. Our team of board-certified cardiologists specializes in the prevention, diagnosis, and treatment of all heart and vascular conditions.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We combine cutting-edge medical technology with personalized patient care to deliver the best possible outcomes for our patients. From preventive cardiology to complex interventional procedures, we are committed to protecting and improving heart health.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80" alt="Medical Team" fill className="object-cover" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            { number: "20+", label: "Years of Excellence" },
                            { number: "50,000+", label: "Patients Treated" },
                            { number: "15", label: "Board-Certified Cardiologists" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center p-8 bg-gradient-to-br from-red-50 to-blue-50 rounded-xl shadow-lg border-t-4 border-red-600">
                                <div className="text-5xl font-bold text-red-600 mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-r from-red-600 to-blue-900 text-white p-12 rounded-xl text-center">
                        <h2 className="text-4xl font-bold mb-4">Trust Your Heart to the Experts</h2>
                        <p className="text-xl mb-8">Experience the HeartCare difference</p>
                        <Link href="/contact" className="inline-block bg-white text-red-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">SCHEDULE CONSULTATION</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
