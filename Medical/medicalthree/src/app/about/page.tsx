import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-purple-600 to-orange-500">
                <Image src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80" alt="About" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">About Bright Kids</h1>
                        <p className="text-2xl">Where every child is special</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
                            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                                Bright Kids Pediatric Center is dedicated to providing exceptional healthcare for children in a warm, welcoming environment. We believe that doctor visits should be positive experiences that help children develop healthy attitudes toward healthcare.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Our team of board-certified pediatricians and caring staff work together to ensure every child receives personalized, compassionate care. From newborns to teenagers, we're here to support your family's health journey.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80" alt="Happy Kids" fill className="object-cover" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            { number: "10+", label: "Years Caring for Kids" },
                            { number: "15,000+", label: "Happy Patients" },
                            { number: "4", label: "Pediatric Specialists" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center p-8 bg-gradient-to-br from-purple-50 to-orange-50 rounded-3xl shadow-lg">
                                <div className="text-5xl font-bold text-purple-600 mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-r from-purple-600 to-orange-500 text-white p-12 rounded-3xl text-center">
                        <h2 className="text-4xl font-bold mb-4">Join the Bright Kids Family!</h2>
                        <p className="text-xl mb-8">We'd love to care for your children</p>
                        <Link href="/contact" className="inline-block bg-white text-purple-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-yellow-100 transition">SCHEDULE VISIT</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
