import Link from "next/link";

export default function Services() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-r from-cyan-900 to-pink-900">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-black mb-6 uppercase tracking-tight">SERVICES</h1>
                    <p className="text-2xl text-gray-300 uppercase tracking-widest">What I Create</p>
                </div>
            </section>

            {/* Main Services */}
            <section className="py-20 bg-gradient-to-b from-black to-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "3D ART", desc: "Cutting-edge 3D modeling and rendering for any project", price: "From $800", icon: "🎮" },
                            { title: "DIGITAL PAINTING", desc: "Futuristic digital illustrations and concept art", price: "From $500", icon: "🖥️" },
                            { title: "CONCEPT DESIGN", desc: "Visionary concept art for games, films, and brands", price: "From $1,000", icon: "🚀" },
                            { title: "NFT ART", desc: "Unique digital art for blockchain and crypto", price: "From $600", icon: "💎" },
                            { title: "MOTION GRAPHICS", desc: "Animated digital art and visual effects", price: "From $1,200", icon: "🎬" },
                            { title: "BRANDING", desc: "Futuristic brand identity and visual design", price: "From $2,000", icon: "⚡" }
                        ].map((service, i) => (
                            <div key={i} className="border-2 border-cyan-500/30 p-8 bg-gradient-to-br from-gray-900 to-black hover:border-pink-500 transition group">
                                <div className="text-6xl mb-4">{service.icon}</div>
                                <h3 className="text-3xl font-black mb-4 text-cyan-400 group-hover:text-pink-500 transition uppercase tracking-tight">{service.title}</h3>
                                <p className="text-gray-400 mb-4">{service.desc}</p>
                                <p className="text-2xl font-black text-white">{service.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Packages */}
            <section className="py-20 bg-black border-y-2 border-cyan-500/30">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 uppercase">
                        PACKAGES
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "STARTER", price: "$1,500", features: ["3 Digital Pieces", "HD Resolution", "2 Revisions", "Source Files"] },
                            { name: "PRO", price: "$4,000", features: ["8 Digital Pieces", "4K Resolution", "Unlimited Revisions", "Source Files", "Commercial License"] },
                            { name: "ULTIMATE", price: "$10,000", features: ["15+ Digital Pieces", "8K Resolution", "Unlimited Revisions", "Source Files", "Full Rights", "Priority Support"] }
                        ].map((pkg, i) => (
                            <div key={i} className="border-2 border-cyan-500 p-8 bg-gradient-to-b from-gray-900 to-black hover:border-pink-500 hover:shadow-lg hover:shadow-cyan-500/50 transition">
                                <h3 className="text-3xl font-black mb-4 text-cyan-400 uppercase tracking-tight">{pkg.name}</h3>
                                <p className="text-5xl font-black text-white mb-6">{pkg.price}</p>
                                <ul className="space-y-3 mb-8">
                                    {pkg.features.map((feature, j) => (
                                        <li key={j} className="flex items-center text-gray-400">
                                            <span className="text-cyan-400 mr-2">▸</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/contact" className="block text-center bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-6 py-4 font-black hover:shadow-lg hover:shadow-cyan-500/50 transition uppercase tracking-wide">
                                    Get Started
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 uppercase">
                        PROCESS
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "BRIEF", desc: "Discuss your vision and goals" },
                            { step: "02", title: "CONCEPT", desc: "Create initial designs and ideas" },
                            { step: "03", title: "CREATE", desc: "Bring your project to life" },
                            { step: "04", title: "DELIVER", desc: "Final files and revisions" }
                        ].map((item, i) => (
                            <div key={i} className="text-center border-2 border-cyan-500/30 p-6 bg-black hover:border-pink-500 transition">
                                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 mb-4">
                                    {item.step}
                                </div>
                                <h3 className="text-2xl font-black mb-3 text-white uppercase tracking-tight">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-cyan-900 to-pink-900">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-black text-white mb-6 uppercase">START YOUR PROJECT</h2>
                    <p className="text-2xl text-gray-300 font-bold mb-8 tracking-wide">LET'S CREATE THE FUTURE</p>
                    <Link href="/contact" className="inline-block bg-white text-black px-12 py-5 text-xl font-black hover:shadow-lg hover:shadow-white/50 transition uppercase tracking-wide">
                        Contact Me
                    </Link>
                </div>
            </section>
        </div>
    );
}
