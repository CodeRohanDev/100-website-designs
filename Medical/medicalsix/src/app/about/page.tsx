import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-emerald-600 to-orange-600">
                <Image src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1920&q=80" alt="About" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">About ClearSkin</h1>
                        <p className="text-2xl">Your skin health experts</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
                            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                                ClearSkin Dermatology & Aesthetics is dedicated to providing exceptional skin care through advanced medical treatments and aesthetic procedures. Our board-certified dermatologists combine clinical expertise with artistic vision to help you achieve healthy, beautiful skin.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We believe everyone deserves to feel confident in their skin. Whether treating medical conditions or enhancing your natural beauty, we provide personalized care in a welcoming, state-of-the-art facility.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80" alt="Clinic" fill className="object-cover" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            { number: "18+", label: "Years of Excellence" },
                            { number: "25,000+", label: "Patients Treated" },
                            { number: "4", label: "Board-Certified Dermatologists" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center p-8 bg-gradient-to-br from-emerald-50 to-orange-50 rounded-xl shadow-lg">
                                <div className="text-5xl font-bold text-emerald-600 mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-r from-emerald-600 to-orange-600 text-white p-12 rounded-xl text-center">
                        <h2 className="text-4xl font-bold mb-4">Experience the Difference</h2>
                        <p className="text-xl mb-8">Schedule your consultation today</p>
                        <Link href="/contact" className="inline-block bg-white text-emerald-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">BOOK CONSULTATION</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
