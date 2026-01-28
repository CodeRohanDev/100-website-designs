import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-white pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80" alt="About" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-violet-950/90 to-violet-950/50"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">About <span className="text-cyan-400">Urban Living</span></h1>
                    <p className="text-xl text-gray-200">Redefining city living since 2009</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-6xl font-bold mb-6 text-violet-950">Our Story</h2>
                            <p className="text-lg text-gray-600 mb-4">
                                Founded in 2009, Urban Living was born from a simple vision: to create exceptional residential experiences in the heart of the city. We believe that urban living should be more than just a place to sleep—it should be a lifestyle that enhances every aspect of your daily life.
                            </p>
                            <p className="text-lg text-gray-600 mb-4">
                                Over the past 15 years, we've developed and managed over 50 buildings across the city's most vibrant neighborhoods. Our properties are home to more than 5,000 residents who have chosen to embrace the urban lifestyle.
                            </p>
                            <p className="text-lg text-gray-600">
                                From modern high-rises to converted lofts, each Urban Living property is designed with the contemporary city dweller in mind—combining style, convenience, and community in prime locations.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-2xl overflow-hidden">
                            <Image src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80" alt="Our Story" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-gradient-to-r from-violet-950 to-violet-800">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { number: "50+", label: "Buildings" },
                            { number: "5,000+", label: "Happy Residents" },
                            { number: "98%", label: "Occupancy Rate" },
                            { number: "15+", label: "Years Experience" }
                        ].map((stat, i) => (
                            <div key={i} className="p-6">
                                <div className="text-6xl font-bold text-cyan-400 mb-2">{stat.number}</div>
                                <div className="text-gray-300 font-semibold text-lg">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-6xl font-bold mb-4 text-violet-950">Our Values</h2>
                        <p className="text-xl text-gray-600">What drives us every day</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "🎯",
                                title: "Location First",
                                desc: "We only develop in neighborhoods where we'd want to live ourselves—places with character, convenience, and community."
                            },
                            {
                                icon: "✨",
                                title: "Design Excellence",
                                desc: "Every detail matters. From architecture to interiors, we create spaces that inspire and delight."
                            },
                            {
                                icon: "🤝",
                                title: "Resident-Centric",
                                desc: "Our residents are our priority. We listen, respond, and continuously improve their living experience."
                            },
                            {
                                icon: "🌱",
                                title: "Sustainability",
                                desc: "We're committed to green building practices and reducing our environmental footprint."
                            },
                            {
                                icon: "💡",
                                title: "Innovation",
                                desc: "From smart home tech to community apps, we embrace innovation that enhances urban living."
                            },
                            {
                                icon: "👥",
                                title: "Community",
                                desc: "We foster connections through events, shared spaces, and programs that bring residents together."
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                                <div className="text-6xl mb-4">{value.icon}</div>
                                <h3 className="text-2xl font-bold mb-3 text-violet-950">{value.title}</h3>
                                <p className="text-gray-600">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-6xl font-bold mb-4 text-violet-950">Leadership Team</h2>
                        <p className="text-xl text-gray-600">Meet the people behind Urban Living</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
                                name: "Alex Chen",
                                title: "CEO & Founder",
                                bio: "Visionary developer with 20+ years in urban real estate. Architecture degree from MIT."
                            },
                            {
                                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
                                name: "Maya Patel",
                                title: "Chief Design Officer",
                                bio: "Award-winning architect. Former lead designer at Gensler. Passionate about livable cities."
                            },
                            {
                                img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
                                name: "Jordan Williams",
                                title: "VP of Resident Experience",
                                bio: "Hospitality expert turned real estate pro. Creates communities, not just buildings."
                            }
                        ].map((member, i) => (
                            <div key={i} className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                                <div className="relative h-80">
                                    <Image src={member.img} alt={member.name} fill className="object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-1 text-violet-950">{member.name}</h3>
                                    <p className="text-cyan-600 font-semibold mb-3">{member.title}</p>
                                    <p className="text-gray-600">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sustainability */}
            <section className="py-20 bg-violet-950 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="relative h-96 rounded-2xl overflow-hidden">
                            <Image src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" alt="Sustainability" fill className="object-cover" />
                        </div>
                        <div>
                            <h2 className="text-6xl font-bold mb-6 text-cyan-400">Sustainable Living</h2>
                            <p className="text-lg text-gray-300 mb-6">
                                We're committed to building a greener future. All our new developments are LEED-certified, featuring energy-efficient systems, green roofs, and sustainable materials.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "100% renewable energy in common areas",
                                    "EV charging stations in all buildings",
                                    "Rooftop gardens and green spaces",
                                    "Water conservation systems",
                                    "Recycling and composting programs",
                                    "Bike storage and car-share programs"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start">
                                        <span className="text-cyan-400 mr-3 text-xl">✓</span>
                                        <span className="text-gray-300">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-cyan-400">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-bold text-violet-950 mb-6">Join Our Community</h2>
                    <p className="text-xl text-violet-900 mb-8">Discover why thousands choose Urban Living</p>
                    <Link href="/properties" className="inline-block bg-violet-950 text-cyan-400 px-12 py-4 font-bold hover:bg-violet-900 transition text-lg">
                        VIEW PROPERTIES
                    </Link>
                </div>
            </section>
        </div>
    );
}
