import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-white pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80" alt="About" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-teal-600/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">About <span className="text-coral-400">Coastal Retreats</span></h1>
                    <p className="text-xl text-white">Creating unforgettable beach memories since 2010</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-6xl font-bold mb-6 text-teal-800">Our Story</h2>
                            <p className="text-lg text-gray-600 mb-4">
                                Coastal Retreats was founded in 2010 by a family of beach lovers who wanted to share their passion for coastal living with the world. What started as a single beachfront property in Malibu has grown into a collection of over 80 luxury vacation rentals across the most beautiful beaches in America.
                            </p>
                            <p className="text-lg text-gray-600 mb-4">
                                We believe that a beach vacation should be more than just a getaway—it should be an experience that rejuvenates your soul and creates memories that last a lifetime. That's why we handpick every property in our collection, ensuring it meets our high standards for location, amenities, and that special something that makes a house feel like home.
                            </p>
                            <p className="text-lg text-gray-600">
                                Over the past 15 years, we've welcomed over 10,000 guests from around the world, and we're proud to maintain a 4.9-star average rating. Our commitment to exceptional service and unforgettable experiences drives everything we do.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80" alt="Our Story" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                        {[
                            { number: "80+", label: "Beach Properties" },
                            { number: "10K+", label: "Happy Guests" },
                            { number: "4.9★", label: "Average Rating" },
                            { number: "15+", label: "Years Experience" }
                        ].map((stat, i) => (
                            <div key={i} className="p-6">
                                <div className="text-6xl font-bold mb-2">{stat.number}</div>
                                <div className="text-teal-100 font-semibold text-lg">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-gradient-to-b from-teal-50 to-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-6xl font-bold mb-4 text-teal-800">Our Values</h2>
                        <p className="text-xl text-gray-600">What makes us different</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "🏖️",
                                title: "Location First",
                                desc: "We only select properties with direct beach access and stunning ocean views. Location is everything."
                            },
                            {
                                icon: "✨",
                                title: "Luxury Standards",
                                desc: "Every property is inspected and must meet our high standards for cleanliness, amenities, and comfort."
                            },
                            {
                                icon: "🤝",
                                title: "Guest Experience",
                                desc: "From booking to checkout, we're here to ensure your vacation is stress-free and memorable."
                            },
                            {
                                icon: "🌊",
                                title: "Coastal Living",
                                desc: "We're passionate about beach life and want to share the joy of coastal living with every guest."
                            },
                            {
                                icon: "💚",
                                title: "Sustainability",
                                desc: "We partner with eco-friendly properties and promote responsible tourism to protect our beaches."
                            },
                            {
                                icon: "🏡",
                                title: "Home Away",
                                desc: "Our properties aren't just rentals—they're homes where you can relax and be yourself."
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition">
                                <div className="text-6xl mb-4">{value.icon}</div>
                                <h3 className="text-2xl font-bold mb-3 text-teal-800">{value.title}</h3>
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
                        <h2 className="text-6xl font-bold mb-4 text-teal-800">Meet Our Team</h2>
                        <p className="text-xl text-gray-600">Beach lovers helping beach lovers</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
                                name: "Jake Martinez",
                                title: "Founder & CEO",
                                bio: "Surfer, beach enthusiast, and hospitality expert with 20+ years experience."
                            },
                            {
                                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
                                name: "Lisa Chen",
                                title: "Director of Guest Services",
                                bio: "Dedicated to creating perfect beach vacations. Former luxury hotel manager."
                            },
                            {
                                img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
                                name: "Marcus Johnson",
                                title: "Property Manager",
                                bio: "Ensures every property is pristine and ready for guests. Detail-oriented perfectionist."
                            }
                        ].map((member, i) => (
                            <div key={i} className="bg-gradient-to-b from-teal-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition">
                                <div className="relative h-80">
                                    <Image src={member.img} alt={member.name} fill className="object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-1 text-teal-800">{member.name}</h3>
                                    <p className="text-coral-500 font-semibold mb-3">{member.title}</p>
                                    <p className="text-gray-600">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sustainability */}
            <section className="py-20 bg-teal-600 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80" alt="Sustainability" fill className="object-cover" />
                        </div>
                        <div>
                            <h2 className="text-6xl font-bold mb-6">Protecting Our Beaches</h2>
                            <p className="text-lg text-teal-100 mb-6">
                                We love the beach, and we're committed to protecting it for future generations. All our properties follow eco-friendly practices, and we partner with local beach conservation organizations.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Beach cleanup programs at every location",
                                    "Eco-friendly cleaning products only",
                                    "Recycling and composting programs",
                                    "Energy-efficient appliances and solar power",
                                    "Water conservation systems",
                                    "Support for local marine conservation"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start">
                                        <span className="text-coral-400 mr-3 text-xl">✓</span>
                                        <span className="text-teal-100">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-coral-500">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-bold text-white mb-6">Join Our Beach Family</h2>
                    <p className="text-xl text-white mb-8">Experience the Coastal Retreats difference</p>
                    <Link href="/properties" className="inline-block bg-white text-coral-500 px-12 py-4 rounded-full font-bold hover:bg-gray-100 transition text-lg shadow-lg">
                        BROWSE PROPERTIES
                    </Link>
                </div>
            </section>
        </div>
    );
}
