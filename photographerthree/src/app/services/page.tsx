import Link from "next/link";

export default function Services() {
    return (
        <div className="min-h-screen bg-slate-950">
            {/* Hero */}
            <section className="py-24 bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold mb-6 text-white">SERVICES</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
                    <p className="text-xl text-slate-400">Premium photography solutions</p>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Luxury Weddings",
                                desc: "Comprehensive coverage for your extraordinary celebration. From intimate ceremonies to grand receptions, we capture every precious moment with sophistication.",
                                price: "Starting at $5,000",
                                features: ["Full day coverage", "Second photographer", "Engagement session", "Premium album", "Online gallery", "Print rights"]
                            },
                            {
                                title: "Executive Portraits",
                                desc: "Professional imagery that commands respect. Perfect for C-suite executives, entrepreneurs, and industry leaders.",
                                price: "Starting at $1,500",
                                features: ["Studio or location", "Professional styling", "Multiple looks", "Retouching included", "High-res files", "Commercial license"]
                            },
                            {
                                title: "Premium Events",
                                desc: "Exclusive coverage for high-end corporate events, galas, and private celebrations.",
                                price: "Starting at $3,000",
                                features: ["6-8 hour coverage", "Multiple photographers", "Same-day highlights", "Online gallery", "Print rights", "Event video option"]
                            },
                            {
                                title: "Editorial & Fashion",
                                desc: "High-end editorial photography for magazines, campaigns, and fashion brands.",
                                price: "Custom Quote",
                                features: ["Concept development", "Professional team", "Studio or location", "Full retouching", "Commercial licensing", "Multiple formats"]
                            },
                            {
                                title: "Architectural",
                                desc: "Stunning photography for luxury properties, hotels, and commercial spaces.",
                                price: "Starting at $2,500",
                                features: ["Interior & exterior", "Twilight shots", "Drone photography", "Professional editing", "Commercial license", "Virtual tours"]
                            },
                            {
                                title: "Brand Photography",
                                desc: "Comprehensive visual content for luxury brands and high-end businesses.",
                                price: "Custom Quote",
                                features: ["Brand strategy", "Content library", "Product photography", "Lifestyle shots", "Full licensing", "Ongoing support"]
                            }
                        ].map((service, i) => (
                            <div key={i} className="bg-slate-900 p-8 border border-amber-500/20 hover:border-amber-500 transition">
                                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                                <p className="text-slate-400 mb-6 leading-relaxed">{service.desc}</p>
                                <p className="text-amber-500 font-bold text-xl mb-6">{service.price}</p>
                                <ul className="space-y-2">
                                    {service.features.map((feature, j) => (
                                        <li key={j} className="text-slate-400 flex items-start">
                                            <span className="text-amber-500 mr-2">✓</span>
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
            <section className="py-24 bg-slate-900">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-4 text-white">OUR PROCESS</h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Consultation", desc: "In-depth discussion of your vision and requirements" },
                            { step: "02", title: "Planning", desc: "Detailed planning and creative direction" },
                            { step: "03", title: "Production", desc: "Professional shoot with expert team" },
                            { step: "04", title: "Delivery", desc: "Expertly edited final images" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="text-5xl font-bold text-amber-500 mb-4">{item.step}</div>
                                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-gradient-to-r from-amber-600 to-amber-500">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold text-slate-950 mb-6">READY TO BEGIN?</h2>
                    <p className="text-xl text-slate-900 mb-12 font-medium">
                        Let's discuss your project
                    </p>
                    <Link href="/contact" className="inline-block bg-slate-950 text-amber-500 px-12 py-4 font-bold hover:bg-slate-900 transition">
                        CONTACT US
                    </Link>
                </div>
            </section>
        </div>
    );
}
