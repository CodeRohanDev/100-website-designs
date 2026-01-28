import Link from "next/link";

export default function Services() {
    return (
        <div className="min-h-screen bg-neutral-50">
            {/* Hero */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-serif italic mb-6 text-rose-900">Services</h1>
                    <div className="w-24 h-px bg-rose-800 mx-auto mb-4"></div>
                    <p className="text-xl text-neutral-600">Elegant photography tailored to your vision</p>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-24 bg-neutral-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                title: "Wedding Photography",
                                desc: "Sophisticated documentation of your celebration with timeless elegance. From intimate ceremonies to grand receptions, every moment is captured with refined artistry.",
                                price: "From $3,200",
                                features: [
                                    "Full day coverage",
                                    "Engagement session included",
                                    "Private online gallery",
                                    "High-resolution images",
                                    "Second photographer",
                                    "Fine art editing"
                                ]
                            },
                            {
                                title: "Portrait Sessions",
                                desc: "Refined portraits for individuals, couples, and families. Studio or location sessions crafted with classical composition and elegant lighting.",
                                price: "From $650",
                                features: [
                                    "2 hour session",
                                    "Multiple locations",
                                    "Wardrobe consultation",
                                    "Professional retouching",
                                    "Print rights included",
                                    "Online gallery"
                                ]
                            },
                            {
                                title: "Event Photography",
                                desc: "Distinguished documentation of corporate events, galas, and special occasions with sophisticated attention to detail.",
                                price: "From $1,500",
                                features: [
                                    "4-8 hour coverage",
                                    "Candid and formal shots",
                                    "Fast turnaround",
                                    "Online gallery",
                                    "Print rights",
                                    "Event highlights"
                                ]
                            },
                            {
                                title: "Fine Art Photography",
                                desc: "Artistic photography with classical appeal, perfect for collectors and those seeking timeless wall art.",
                                price: "Custom Quote",
                                features: [
                                    "Concept development",
                                    "Location scouting",
                                    "Museum-quality prints",
                                    "Limited editions",
                                    "Framing options",
                                    "Certificate of authenticity"
                                ]
                            }
                        ].map((service, i) => (
                            <div key={i} className="bg-white p-10 border border-rose-900/10 hover:border-rose-800 transition">
                                <h3 className="text-3xl font-serif italic mb-4 text-rose-900">{service.title}</h3>
                                <p className="text-neutral-600 mb-6 leading-relaxed">{service.desc}</p>
                                <p className="text-2xl text-rose-800 mb-8 font-medium">{service.price}</p>
                                <ul className="space-y-3">
                                    {service.features.map((feature, j) => (
                                        <li key={j} className="text-neutral-600 flex items-start">
                                            <span className="text-rose-800 mr-3">•</span>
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
                    <h2 className="text-5xl font-serif italic text-center mb-6 text-rose-900">The Experience</h2>
                    <div className="w-24 h-px bg-rose-800 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        {[
                            {
                                step: "01",
                                title: "Consultation",
                                desc: "We begin with an in-depth discussion of your vision, preferences, and expectations"
                            },
                            {
                                step: "02",
                                title: "Planning",
                                desc: "Meticulous planning of every detail, from locations to timing and styling"
                            },
                            {
                                step: "03",
                                title: "Photography",
                                desc: "The session itself, where artistry meets technical excellence"
                            },
                            {
                                step: "04",
                                title: "Delivery",
                                desc: "Beautifully edited images delivered through a private online gallery"
                            }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="text-5xl font-serif italic text-rose-300 mb-4">{item.step}</div>
                                <h3 className="text-2xl font-serif italic mb-3 text-rose-900">{item.title}</h3>
                                <p className="text-neutral-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Investment */}
            <section className="py-24 bg-neutral-100">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-serif italic text-center mb-6 text-rose-900">Investment</h2>
                    <div className="w-24 h-px bg-rose-800 mx-auto mb-12"></div>
                    <div className="bg-white p-12 border border-rose-900/10">
                        <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                            Each photography session is a bespoke experience, tailored to your unique needs and vision. Investment begins at $650 for portrait sessions and $3,200 for wedding coverage.
                        </p>
                        <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                            All packages include professional editing, high-resolution digital files, print rights, and a private online gallery. Custom packages are available for unique requirements.
                        </p>
                        <p className="text-lg text-neutral-700 leading-relaxed">
                            A retainer and signed agreement are required to secure your date. Payment plans are available for wedding packages.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-rose-950 text-neutral-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-serif italic mb-6">Begin Your Journey</h2>
                    <div className="w-24 h-px bg-rose-700 mx-auto mb-6"></div>
                    <p className="text-xl mb-12 text-neutral-300">
                        Let's discuss how we can create timeless images for you
                    </p>
                    <Link href="/contact" className="inline-block border-2 border-neutral-50 text-neutral-50 px-12 py-4 hover:bg-neutral-50 hover:text-rose-900 transition">
                        Inquire Now
                    </Link>
                </div>
            </section>
        </div>
    );
}
