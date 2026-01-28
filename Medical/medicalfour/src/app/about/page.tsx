import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-blue-900 to-teal-600">
                <Image src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80" alt="About" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">About ActiveLife</h1>
                        <p className="text-2xl">Leaders in orthopedic excellence</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
                            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                                ActiveLife Orthopedics & Sports Medicine is dedicated to helping patients return to active, pain-free lifestyles through expert orthopedic care. Our team of board-certified surgeons specializes in treating sports injuries, joint conditions, and musculoskeletal disorders using the latest minimally invasive techniques.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We combine advanced surgical expertise with comprehensive rehabilitation programs to ensure optimal recovery and long-term success. Whether you're a professional athlete or weekend warrior, we're committed to getting you back in the game.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80" alt="Medical Team" fill className="object-cover" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            { number: "25+", label: "Years of Excellence" },
                            { number: "30,000+", label: "Successful Procedures" },
                            { number: "8", label: "Orthopedic Specialists" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center p-8 bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg shadow-lg border-t-4 border-teal-500">
                                <div className="text-5xl font-bold text-teal-600 mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-r from-blue-900 to-teal-600 text-white p-12 rounded-lg text-center">
                        <h2 className="text-4xl font-bold mb-4">Ready to Move Forward?</h2>
                        <p className="text-xl mb-8">Experience the ActiveLife difference</p>
                        <Link href="/contact" className="inline-block bg-white text-blue-900 px-10 py-4 text-lg font-bold rounded hover:bg-gray-100 transition">SCHEDULE CONSULTATION</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
