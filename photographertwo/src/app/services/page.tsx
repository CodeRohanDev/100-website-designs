import Link from "next/link";

export default function Services() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* Hero */}
            <section className="py-24 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-serif mb-6 text-stone-800">Services</h1>
                    <p className="text-xl text-stone-600">Natural photography for life's moments</p>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                title: "Wedding Photography",
                                desc: "Relaxed, natural coverage of your wedding day. I focus on capturing genuine emotions and candid moments rather than stiff, posed shots.",
                                price: "Starting at $2,800",
                                features: [
                                    "8-10 hours coverage",
                                    "Engagement session included",
                                    "Online gallery with download rights",
                                    "Natural, documentary style",
                                    "Second photographer available"
                                ]
                            },
                            {
                                title: "Family Sessions",
                                desc: "Comfortable, fun sessions that capture your family's authentic connections. Perfect for families who want natural, relaxed portraits.",
                                price: "Starting at $450",
                                features: [
                                    "1-2 hour session",
                                    "Location of your choice",
                                    "Online gallery with download rights",
                                    "Wardrobe guidance provided",
                                    "Natural editing style"
                                ]
                            },
                            {
                                title: "Lifestyle Photography",
                                desc: "Documentary-style sessions capturing real life moments. Great for maternity, newborn, or just celebrating everyday life.",
                                price: "Starting at $550",
                                features: [
                                    "2 hour session",
                                    "In-home or outdoor location",
                                    "Online gallery with download rights",
                                    "Candid, natural approach",
                                    "Lifestyle editing"
                                ]
                            },
                            {
                                title: "Couples Sessions",
                                desc: "Relaxed sessions for couples who want authentic photos together. Perfect for engagements, anniversaries, or just because.",
                                price: "Starting at $400",
                                features: [
                                    "1 hour session",
                                    "Beautiful outdoor location",
                                    "Online gallery with download rights",
                                    "Natural posing guidance",
                                    "Golden hour timing"
                                ]
                            }
                        ].map((service, i) => (
                            <div key={i} className="bg-white p-8 rounded-lg shadow-sm">
                                <h3 className="text-3xl font-serif mb-4 text-stone-800">{service.title}</h3>
                                <p className="text-stone-600 mb-6 leading-relaxed">{service.desc}</p>
                                <p className="text-2xl text-amber-700 mb-6 font-medium">{service.price}</p>
                                <ul className="space-y-3 mb-6">
                                    {service.features.map((feature, j) => (
                                        <li key={j} className="text-stone-600 flex items-start">
                                            <span className="text-amber-700 mr-2">✓</span>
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
            <section className="py-24 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-serif text-center mb-16 text-stone-800">How It Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "1", title: "Connect", desc: "We'll chat about your vision and what you're looking for" },
                            { step: "2", title: "Plan", desc: "I'll help you choose the perfect location and timing" },
                            { step: "3", title: "Shoot", desc: "Relaxed session focused on natural moments" },
                            { step: "4", title: "Enjoy", desc: "Receive your beautifully edited photos" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="w-16 h-16 bg-amber-700 text-white rounded-full flex items-center justify-center text-2xl font-serif mx-auto mb-4">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-serif mb-3 text-stone-800">{item.title}</h3>
                                <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Add-ons */}
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-serif text-center mb-12 text-stone-800">Add-Ons</h2>
                    <div className="space-y-6">
                        {[
                            { title: "Additional Hour", price: "$200" },
                            { title: "Second Photographer", price: "$400" },
                            { title: "Prints & Albums", price: "Custom pricing" },
                            { title: "Travel (over 50 miles)", price: "$1/mile" }
                        ].map((addon, i) => (
                            <div key={i} className="flex justify-between items-center border-b border-stone-200 pb-4">
                                <span className="text-lg text-stone-700">{addon.title}</span>
                                <span className="text-lg text-amber-700 font-medium">{addon.price}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-stone-800 text-stone-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-serif mb-6">Ready to Book?</h2>
                    <p className="text-xl mb-12 text-stone-300">
                        Let's chat about your session
                    </p>
                    <Link href="/contact" className="inline-block bg-amber-700 text-white px-12 py-4 hover:bg-amber-800 transition">
                        Contact Me
                    </Link>
                </div>
            </section>
        </div>
    );
}
