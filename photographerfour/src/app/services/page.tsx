import Link from "next/link";

export default function Services() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-coral-50">
            {/* Hero */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold mb-6 text-gray-900">Services</h1>
                    <p className="text-xl text-gray-600">Creative photography solutions</p>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Creative Weddings",
                                desc: "Artistic wedding photography that captures the emotion and beauty of your day with a unique creative perspective.",
                                price: "Starting at $2,200",
                                gradient: "from-teal-500 to-cyan-500",
                                features: ["8 hours coverage", "Creative editing", "Online gallery", "Print rights", "Engagement session"]
                            },
                            {
                                title: "Artistic Portraits",
                                desc: "Expressive portrait sessions that showcase personality and style through creative composition and lighting.",
                                price: "Starting at $400",
                                gradient: "from-coral-500 to-pink-500",
                                features: ["1-2 hour session", "Creative direction", "Online gallery", "Print rights", "Artistic editing"]
                            },
                            {
                                title: "Brand Photography",
                                desc: "Creative visual content for modern brands looking to stand out with unique, artistic imagery.",
                                price: "Starting at $800",
                                gradient: "from-purple-500 to-indigo-500",
                                features: ["Creative concept", "Multiple setups", "Online gallery", "Commercial license", "Social media ready"]
                            },
                            {
                                title: "Event Photography",
                                desc: "Dynamic event coverage with an artistic eye, capturing the energy and moments that matter.",
                                price: "Starting at $900",
                                gradient: "from-green-500 to-teal-500",
                                features: ["4-6 hours coverage", "Creative angles", "Online gallery", "Print rights", "Fast turnaround"]
                            }
                        ].map((service, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
                                <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl mb-6`}></div>
                                <h3 className="text-3xl font-bold mb-4 text-gray-900">{service.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
                                <p className="text-2xl font-bold text-teal-600 mb-6">{service.price}</p>
                                <ul className="space-y-3">
                                    {service.features.map((feature, j) => (
                                        <li key={j} className="text-gray-600 flex items-start">
                                            <span className="text-teal-600 mr-2">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Creative Process</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "1", title: "Discovery", desc: "We discuss your vision and creative goals", gradient: "from-teal-500 to-cyan-500" },
                            { step: "2", title: "Planning", desc: "I develop a creative concept and plan", gradient: "from-coral-500 to-pink-500" },
                            { step: "3", title: "Creation", desc: "The shoot where magic happens", gradient: "from-purple-500 to-indigo-500" },
                            { step: "4", title: "Delivery", desc: "Beautifully edited final images", gradient: "from-green-500 to-teal-500" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className={`w-16 h-16 bg-gradient-to-r ${item.gradient} rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4`}>
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Add-ons */}
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-12 text-gray-900">Add-Ons</h2>
                    <div className="bg-white p-8 rounded-3xl shadow-lg">
                        <div className="space-y-6">
                            {[
                                { title: "Additional Hour", price: "$150" },
                                { title: "Second Photographer", price: "$350" },
                                { title: "Premium Album", price: "$400" },
                                { title: "Video Highlights", price: "$500" }
                            ].map((addon, i) => (
                                <div key={i} className="flex justify-between items-center border-b border-gray-200 pb-4 last:border-0">
                                    <span className="text-lg text-gray-700 font-semibold">{addon.title}</span>
                                    <span className="text-lg text-teal-600 font-bold">{addon.price}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold mb-6">Ready to Start?</h2>
                    <p className="text-xl mb-12 text-teal-100">
                        Let's create something amazing together
                    </p>
                    <Link href="/contact" className="inline-block bg-white text-teal-600 px-12 py-4 rounded-full hover:shadow-lg transition font-semibold">
                        Contact Me
                    </Link>
                </div>
            </section>
        </div>
    );
}
