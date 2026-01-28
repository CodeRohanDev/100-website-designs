import Link from "next/link";

export default function Services() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-black text-white mb-6">SERVICES</h1>
                    <p className="text-2xl text-white font-bold">🎨 What I Can Create For You 🌈</p>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Custom Artwork", desc: "Original pieces tailored to your vision and space", price: "From $500", emoji: "🎨", gradient: "from-red-500 to-orange-500" },
                            { title: "Murals", desc: "Large-scale colorful installations for homes and businesses", price: "From $2000", emoji: "🖌️", gradient: "from-purple-500 to-pink-500" },
                            { title: "Digital Art", desc: "Vibrant digital creations for print or web", price: "From $300", emoji: "💻", gradient: "from-blue-500 to-cyan-500" },
                            { title: "Art Prints", desc: "High-quality prints of my existing work", price: "From $50", emoji: "🖼️", gradient: "from-green-500 to-yellow-500" },
                            { title: "Commissions", desc: "Personalized pieces bringing your ideas to life", price: "From $800", emoji: "✨", gradient: "from-pink-500 to-purple-500" },
                            { title: "Workshops", desc: "Learn my colorful techniques in fun sessions", price: "From $150", emoji: "🎓", gradient: "from-orange-500 to-red-500" }
                        ].map((service, i) => (
                            <div key={i} className={`bg-gradient-to-br ${service.gradient} p-8 rounded-3xl shadow-2xl text-white hover:scale-105 transition transform`}>
                                <div className="text-6xl mb-4">{service.emoji}</div>
                                <h3 className="text-3xl font-black mb-4">{service.title}</h3>
                                <p className="text-lg font-semibold mb-4">{service.desc}</p>
                                <p className="text-2xl font-black">{service.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Packages */}
            <section className="py-20 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        SPECIAL PACKAGES
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Starter Pack", price: "$1,200", features: ["3 Small Pieces", "Digital Sketches", "2 Revisions", "Framing Included"] },
                            { name: "Pro Pack", price: "$3,500", features: ["5 Medium Pieces", "Custom Color Palette", "Unlimited Revisions", "Premium Framing", "Installation"] },
                            { name: "Ultimate Pack", price: "$8,000", features: ["Large Mural", "Multiple Pieces", "Full Consultation", "Unlimited Revisions", "Installation", "Maintenance Guide"] }
                        ].map((pkg, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-2xl hover:scale-105 transition transform">
                                <h3 className="text-3xl font-black mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    {pkg.name}
                                </h3>
                                <p className="text-5xl font-black text-gray-800 mb-6">{pkg.price}</p>
                                <ul className="space-y-3 mb-8">
                                    {pkg.features.map((feature, j) => (
                                        <li key={j} className="flex items-center text-gray-700 font-semibold">
                                            <span className="text-2xl mr-2">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/contact" className="block text-center bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 rounded-full font-black hover:scale-105 transition transform">
                                    GET STARTED
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                        MY PROCESS
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "1", title: "Consultation", desc: "We discuss your vision and ideas" },
                            { step: "2", title: "Concept", desc: "I create sketches and color palettes" },
                            { step: "3", title: "Creation", desc: "I bring your vision to colorful life" },
                            { step: "4", title: "Delivery", desc: "You receive your vibrant artwork" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-3xl font-black mx-auto mb-4">
                                    {item.step}
                                </div>
                                <h3 className="text-2xl font-black mb-3 text-gray-800">{item.title}</h3>
                                <p className="text-gray-600 font-semibold">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-black text-white mb-6">READY TO START?</h2>
                    <p className="text-2xl text-white font-bold mb-8">Let's create something colorful together! 🎨</p>
                    <Link href="/contact" className="inline-block bg-white text-purple-600 px-12 py-5 rounded-full text-xl font-black hover:scale-110 transition transform">
                        CONTACT ME
                    </Link>
                </div>
            </section>
        </div>
    );
}
