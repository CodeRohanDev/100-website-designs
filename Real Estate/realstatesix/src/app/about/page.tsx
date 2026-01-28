import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-stone-50 pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80" alt="About" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-950/80 to-amber-900/40"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">About <span className="text-amber-400">Ranch & Land</span></h1>
                    <p className="text-xl text-amber-100">Three decades of rural real estate expertise</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-6xl font-bold mb-6 text-amber-950">Our Story</h2>
                            <p className="text-lg text-stone-600 mb-4">
                                Founded in 1994 by fourth-generation rancher Tom Henderson, Ranch & Land was born from a simple belief: rural property buyers deserve agents who truly understand country living. Not just the real estate, but the lifestyle, the land, and the legacy.
                            </p>
                            <p className="text-lg text-stone-600 mb-4">
                                For over 30 years, we've specialized exclusively in ranches, farms, and rural properties across America's heartland. We're not city agents dabbling in country real estate—we're ranchers, farmers, and landowners ourselves. We know the difference between good pasture and poor, understand water rights and mineral rights, and can spot quality land from a mile away.
                            </p>
                            <p className="text-lg text-stone-600">
                                We've helped over 1,000 families find their piece of the American dream, from working cattle ranches to recreational hunting properties, from horse farms to crop land. Our reputation is built on honesty, expertise, and a genuine love for the land.
                            </p>
                        </div>
                        <div className="relative h-96 overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80" alt="Our Story" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-amber-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                        {[
                            { number: "250+", label: "Properties Listed" },
                            { number: "30+", label: "Years Experience" },
                            { number: "500K+", label: "Acres Sold" },
                            { number: "1,000+", label: "Happy Landowners" }
                        ].map((stat, i) => (
                            <div key={i} className="p-6">
                                <div className="text-6xl font-bold mb-2">{stat.number}</div>
                                <div className="text-amber-200 font-semibold text-lg">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Expertise */}
            <section className="py-20 bg-stone-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-6xl font-bold mb-4 text-amber-950">Our Expertise</h2>
                        <p className="text-xl text-stone-600">What sets us apart</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "🌾",
                                title: "Land Knowledge",
                                desc: "We understand soil quality, water rights, grazing capacity, and land productivity. We can walk a property and tell you what it's truly worth."
                            },
                            {
                                icon: "🤠",
                                title: "Rural Living",
                                desc: "We're not just selling land—we're helping you find a lifestyle. We understand the challenges and rewards of country living."
                            },
                            {
                                icon: "📋",
                                title: "Full Service",
                                desc: "From initial search to closing, we handle surveys, inspections, financing, and all the details that make rural transactions complex."
                            },
                            {
                                icon: "🗺️",
                                title: "Regional Experts",
                                desc: "Our agents live and work in the regions they serve. They know the local markets, weather patterns, and community."
                            },
                            {
                                icon: "🤝",
                                title: "Honest Dealing",
                                desc: "No high-pressure sales. No inflated prices. Just honest advice from people who care about matching you with the right property."
                            },
                            {
                                icon: "🏆",
                                title: "Proven Results",
                                desc: "Three decades of successful transactions. Our reputation speaks for itself in rural communities across America."
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 shadow-lg hover:shadow-xl transition">
                                <div className="text-6xl mb-4">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-3 text-amber-950">{item.title}</h3>
                                <p className="text-stone-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-6xl font-bold mb-4 text-amber-950">Our Team</h2>
                        <p className="text-xl text-stone-600">Experienced land specialists</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
                                name: "Tom Henderson",
                                title: "Founder & Broker",
                                bio: "4th generation rancher. 30+ years selling ranches and farms across the West."
                            },
                            {
                                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
                                name: "Sarah Mitchell",
                                title: "Senior Land Specialist",
                                bio: "Horse farm owner. Expert in equestrian properties and Kentucky bluegrass region."
                            },
                            {
                                img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
                                name: "Jake Morrison",
                                title: "Hunting Land Expert",
                                bio: "Wildlife biologist turned agent. Specializes in recreational and hunting properties."
                            }
                        ].map((member, i) => (
                            <div key={i} className="bg-stone-100 overflow-hidden shadow-lg hover:shadow-xl transition">
                                <div className="relative h-80">
                                    <Image src={member.img} alt={member.name} fill className="object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-1 text-amber-950">{member.name}</h3>
                                    <p className="text-amber-700 font-semibold mb-3">{member.title}</p>
                                    <p className="text-stone-600">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 bg-amber-900 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-6xl font-bold mb-4">Our Values</h2>
                        <p className="text-xl text-amber-200">What we stand for</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: "Integrity", desc: "We tell you the truth about a property, even if it means losing a sale. Your trust is worth more than any commission." },
                            { title: "Expertise", desc: "We invest in ongoing education about land management, agriculture, and rural markets to serve you better." },
                            { title: "Community", desc: "We're part of the rural communities we serve. Your neighbors are our neighbors." },
                            { title: "Legacy", desc: "We understand that land is more than an investment—it's a legacy you're building for future generations." }
                        ].map((value, i) => (
                            <div key={i} className="bg-amber-800 p-8 hover:bg-amber-700 transition">
                                <h3 className="text-3xl font-bold mb-4">{value.title}</h3>
                                <p className="text-amber-100 text-lg">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-amber-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-bold text-white mb-6">Work With Us</h2>
                    <p className="text-xl text-amber-100 mb-8">Experience the Ranch & Land difference</p>
                    <Link href="/contact" className="inline-block bg-white text-amber-900 px-12 py-4 font-bold hover:bg-amber-50 transition text-lg">
                        GET STARTED
                    </Link>
                </div>
            </section>
        </div>
    );
}
