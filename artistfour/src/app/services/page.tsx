import Link from "next/link";

export default function Services() {
    return (
        <div className="min-h-screen bg-amber-50">
            {/* Hero */}
            <section className="py-20 bg-amber-900 text-amber-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-serif font-bold mb-6">Services</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
                    <p className="text-2xl font-serif italic">Classical Art for Modern Times</p>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Custom Portraits", desc: "Classical portrait paintings capturing timeless elegance", price: "From $1,200", icon: "🎨" },
                            { title: "Restoration", desc: "Expert restoration of vintage and antique artworks", price: "From $800", icon: "🖼️" },
                            { title: "Commissions", desc: "Personalized vintage-style artwork for your space", price: "From $1,500", icon: "✨" },
                            { title: "Still Life", desc: "Traditional still life compositions", price: "From $900", icon: "🍎" },
                            { title: "Landscape Paintings", desc: "Scenic landscapes in classical style", price: "From $1,000", icon: "🏞️" },
                            { title: "Art Consultation", desc: "Expert advice on collecting and displaying vintage art", price: "From $200/hr", icon: "📚" }
                        ].map((service, i) => (
                            <div key={i} className="border-4 border-amber-800 p-8 bg-amber-50 hover:bg-amber-100 transition">
                                <div className="text-5xl mb-4 text-center">{service.icon}</div>
                                <h3 className="text-2xl font-serif font-bold mb-4 text-amber-900 text-center">{service.title}</h3>
                                <p className="text-amber-700 font-serif text-center mb-4">{service.desc}</p>
                                <p className="text-xl font-serif font-bold text-amber-900 text-center">{service.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Packages */}
            <section className="py-20 bg-amber-100">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-serif font-bold text-center mb-4 text-amber-900">Commission Packages</h2>
                    <div className="w-24 h-1 bg-amber-800 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Classic", price: "$2,500", features: ["Single Portrait", "16x20 Canvas", "Classical Style", "2 Revisions", "Framing Included"] },
                            { name: "Heritage", price: "$5,000", features: ["Family Portrait", "24x30 Canvas", "Vintage Aesthetic", "Unlimited Revisions", "Premium Framing", "Certificate"] },
                            { name: "Legacy", price: "$10,000", features: ["Large Commission", "36x48 Canvas", "Museum Quality", "Full Consultation", "Unlimited Revisions", "Premium Framing", "Installation"] }
                        ].map((pkg, i) => (
                            <div key={i} className="border-8 border-double border-amber-800 p-8 bg-white hover:shadow-2xl transition">
                                <h3 className="text-3xl font-serif font-bold mb-4 text-amber-900 text-center">{pkg.name}</h3>
                                <p className="text-4xl font-serif font-bold text-amber-800 text-center mb-6">{pkg.price}</p>
                                <ul className="space-y-3 mb-8 font-serif text-amber-700">
                                    {pkg.features.map((feature, j) => (
                                        <li key={j} className="flex items-start">
                                            <span className="mr-2">•</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/contact" className="block text-center bg-amber-800 text-amber-50 px-6 py-3 font-serif hover:bg-amber-900 transition border-2 border-amber-900">
                                    Inquire Now
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-serif font-bold text-center mb-4 text-amber-900">The Process</h2>
                    <div className="w-24 h-1 bg-amber-800 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "I", title: "Consultation", desc: "Discuss your vision and requirements" },
                            { step: "II", title: "Sketches", desc: "Review preliminary drawings" },
                            { step: "III", title: "Creation", desc: "Watch your piece come to life" },
                            { step: "IV", title: "Delivery", desc: "Receive your finished artwork" }
                        ].map((item, i) => (
                            <div key={i} className="text-center border-4 border-amber-800 p-6 bg-amber-50">
                                <div className="text-4xl font-serif font-bold text-amber-900 mb-4">{item.step}</div>
                                <h3 className="text-xl font-serif font-bold mb-3 text-amber-900">{item.title}</h3>
                                <p className="text-amber-700 font-serif">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-amber-900 text-amber-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-serif font-bold mb-6">Ready to Commission?</h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
                    <p className="text-xl font-serif mb-8">
                        Let's create a timeless piece together
                    </p>
                    <Link href="/contact" className="inline-block bg-amber-50 text-amber-900 px-12 py-4 text-lg font-serif hover:bg-amber-100 transition border-2 border-amber-50">
                        Contact Me
                    </Link>
                </div>
            </section>
        </div>
    );
}
