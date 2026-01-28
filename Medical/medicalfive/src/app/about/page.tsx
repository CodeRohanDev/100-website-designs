import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-rose-500 to-purple-600">
                <Image src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1920&q=80" alt="About" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">About Serenity</h1>
                        <p className="text-2xl">Empowering women's health</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
                            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                                Serenity Women's Health Center is dedicated to providing compassionate, comprehensive healthcare for women at every stage of life. We believe in treating the whole person, not just symptoms, in a comfortable, supportive environment.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Our team of experienced physicians and staff are committed to empowering women with the knowledge and care they need to make informed decisions about their health and wellness.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80" alt="Care" fill className="object-cover" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            { number: "15+", label: "Years of Service" },
                            { number: "20,000+", label: "Women Served" },
                            { number: "4", label: "Specialist Physicians" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center p-8 bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl shadow-lg">
                                <div className="text-5xl font-bold text-rose-600 mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-r from-rose-500 to-purple-600 text-white p-12 rounded-2xl text-center">
                        <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
                        <p className="text-xl mb-8">Experience compassionate women's healthcare</p>
                        <Link href="/contact" className="inline-block bg-white text-rose-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">SCHEDULE APPOINTMENT</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
