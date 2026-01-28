import Link from "next/link";

export default function Services() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-light mb-6 tracking-widest text-gray-900">SERVICES</h1>
                    <div className="w-16 h-px bg-gray-900 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600 font-light">Professional photography tailored to your needs</p>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {[
                            {
                                title: "Wedding Photography",
                                desc: "Comprehensive coverage of your special day, from preparation to reception. Includes engagement session and full-day coverage.",
                                price: "From $2,500",
                                features: ["Full day coverage", "Engagement session", "Online gallery", "Print rights", "Second photographer"]
                            },
                            {
                                title: "Portrait Sessions",
                                desc: "Professional portraits for individuals, couples, and families. Studio or location shoots available.",
                                price: "From $500",
                                features: ["1-2 hour session", "Multiple outfit changes", "Online gallery", "Print rights", "Retouching included"]
                            },
                            {
                                title: "Event Coverage",
                                desc: "Professional documentation of corporate events, parties, and special occasions.",
                                price: "From $1,200",
                                features: ["4-8 hour coverage", "Online gallery", "Print rights", "Fast turnaround", "Event highlights"]
                            },
                            {
                                title: "Corporate Photography",
                                desc: "Professional headshots and corporate event coverage for businesses and organizations.",
                                price: "From $800",
                                features: ["On-location service", "Multiple subjects", "Professional retouching", "Print rights", "Fast delivery"]
                            },
                            {
                                title: "Lifestyle Sessions",
                                desc: "Candid, natural photography capturing everyday moments and authentic connections.",
                                price: "From $600",
                                features: ["2 hour session", "Location of choice", "Online gallery", "Print rights", "Natural editing"]
                            },
                            {
                                title: "Commercial Photography",
                                desc: "High-quality images for marketing, advertising, and promotional materials.",
                                price: "Custom Quote",
                                features: ["Concept development", "Professional styling", "Full licensing", "Retouching", "Multiple formats"]
                            }
                        ].map((service, i) => (
                            <div key={i} className="border border-gray-200 p-8 hover:shadow-lg transition">
                                <h3 className="text-2xl font-light mb-4 tracking-wide text-gray-900">{service.title}</h3>
                                <p className="text-gray-600 font-light mb-6 leading-relaxed">{service.desc}</p>
                                <p className="text-xl font-light mb-6 text-gray-900">{service.price}</p>
                                <ul className="space-y-2 mb-6">
                                    {service.features.map((feature, j) => (
                                        <li key={j} className="text-gray-600 font-light flex items-start">
                                            <span className="mr-2">•</span>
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
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-light text-center mb-4 tracking-widest text-gray-900">THE PROCESS</h2>
                    <div className="w-16 h-px bg-gray-900 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        {[
                            { step: "01", title: "Consultation", desc: "We discuss your vision, needs, and expectations" },
                            { step: "02", title: "Planning", desc: "Detailed planning of locations, timing, and logistics" },
                            { step: "03", title: "Photography", desc: "Professional shoot with attention to every detail" },
                            { step: "04", title: "Delivery", desc: "Edited images delivered via online gallery" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="text-4xl font-light text-gray-400 mb-4">{item.step}</div>
                                <h3 className="text-xl font-light mb-3 tracking-wide text-gray-900">{item.title}</h3>
                                <p className="text-gray-600 font-light leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* CTA */}
            < section className="py-24" >
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-light mb-6 tracking-widest text-gray-900">READY TO BEGIN?</h2>
                    <div className="w-16 h-px bg-gray-900 mx-auto mb-6"></div>
                    <p className="text-xl text-gray-600 font-light mb-12">
                        Let's discuss your photography needs
                    </p>
                    <Link href="/contact" className="inline-block bg-gray-900 text-white px-12 py-4 font-light hover:bg-gray-800 transition tracking-wide">
                        Contact Me
                    </Link>
                </div>
            </section >
        </div >
    );
}