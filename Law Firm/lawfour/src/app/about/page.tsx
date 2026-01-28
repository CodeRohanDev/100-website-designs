import Link from "next/link";
import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-br from-teal-600 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        About New Horizons Immigration Law
                    </h1>
                    <p className="text-2xl max-w-3xl">
                        Dedicated to helping families achieve their American dream through compassionate, expert legal representation
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Story</h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mb-6"></div>
                            <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                New Horizons Immigration Law was founded on a simple belief: every person deserves the opportunity to build a better life for themselves and their families.
                            </p>
                            <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                Our founding attorney, herself the daughter of immigrants, understands firsthand the challenges, hopes, and dreams that come with the immigration journey. This personal connection drives our commitment to providing compassionate, effective legal representation.
                            </p>
                            <p className="text-xl text-gray-700 leading-relaxed">
                                For over 15 years, we've helped more than 5,000 families navigate the complex U.S. immigration system, reunite with loved ones, and achieve their dreams of living in America.
                            </p>
                        </div>
                        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80"
                                alt="Our Team"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Mission */}
            <section className="py-20 bg-gradient-to-br from-teal-50 to-orange-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Mission & Values</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "❤️",
                                title: "Compassion First",
                                desc: "We treat every client with dignity, respect, and understanding. Your story matters to us, and we're here to support you through every challenge."
                            },
                            {
                                icon: "⚖️",
                                title: "Expert Advocacy",
                                desc: "Our attorneys stay current with constantly changing immigration laws and policies to provide the most effective representation possible."
                            },
                            {
                                icon: "🤝",
                                title: "Cultural Sensitivity",
                                desc: "We celebrate diversity and provide multilingual services to ensure clear communication and cultural understanding throughout your case."
                            },
                            {
                                icon: "💪",
                                title: "Tireless Dedication",
                                desc: "We fight for your rights and work tirelessly to achieve the best possible outcome for you and your family."
                            },
                            {
                                icon: "🌟",
                                title: "Integrity",
                                desc: "We provide honest, transparent advice and never make promises we can't keep. Your trust is our most valuable asset."
                            },
                            {
                                icon: "🏆",
                                title: "Excellence",
                                desc: "With a 98% success rate, we're committed to delivering exceptional results through meticulous preparation and skilled advocacy."
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                                <div className="text-5xl mb-4">{value.icon}</div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-900">{value.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What Sets Us Apart */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">What Sets Us Apart</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold mb-4 text-teal-700">Multilingual Team</h3>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Our attorneys and staff speak Spanish, Portuguese, Haitian Creole, and other languages. We ensure you fully understand every step of your case in your preferred language.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                Language barriers should never prevent you from accessing quality legal representation.
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold mb-4 text-orange-600">Personal Connection</h3>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Many of our attorneys are immigrants or children of immigrants. We understand your journey because we've lived it ourselves or through our families.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                This personal connection drives our passion for immigration law and our commitment to your success.
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold mb-4 text-teal-700">Comprehensive Services</h3>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                From family reunification to deportation defense, from work visas to citizenship, we handle all aspects of immigration law under one roof.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                You won't need to go anywhere else—we're your complete immigration law solution.
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold mb-4 text-orange-600">Affordable Excellence</h3>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                We believe quality legal representation should be accessible to everyone. We offer flexible payment plans and transparent pricing.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                Free consultations help you understand your options and costs before making any commitment.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Community Involvement */}
            <section className="py-20 bg-gradient-to-br from-teal-50 to-orange-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">Community Involvement</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto mb-4"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We're committed to giving back to the immigrant communities we serve
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Free Legal Clinics",
                                desc: "We host monthly legal clinics providing free consultations and basic immigration advice to those who need it most."
                            },
                            {
                                title: "Know Your Rights Workshops",
                                desc: "Educational workshops teaching immigrants about their legal rights and how to protect themselves."
                            },
                            {
                                title: "Pro Bono Services",
                                desc: "We dedicate a portion of our practice to pro bono cases for asylum seekers and those facing deportation."
                            },
                            {
                                title: "Community Partnerships",
                                desc: "We partner with local organizations to provide comprehensive support services beyond legal representation."
                            }
                        ].map((activity, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg">
                                <h3 className="text-2xl font-bold mb-4 text-teal-700">{activity.title}</h3>
                                <p className="text-gray-700 leading-relaxed">{activity.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-gradient-to-r from-teal-600 to-orange-500 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "15+", label: "Years of Service" },
                            { number: "5000+", label: "Successful Cases" },
                            { number: "98%", label: "Approval Rate" },
                            { number: "50+", label: "Countries Served" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                                <div className="text-teal-100">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6 text-gray-900">Ready to Begin Your Journey?</h2>
                    <p className="text-xl mb-10 text-gray-600">
                        Let us help you achieve your American dream
                    </p>
                    <Link href="/contact" className="inline-block bg-gradient-to-r from-teal-600 to-orange-500 text-white px-12 py-4 rounded-full font-bold hover:shadow-lg transition">
                        Schedule Free Consultation
                    </Link>
                </div>
            </section>
        </div>
    );
}
