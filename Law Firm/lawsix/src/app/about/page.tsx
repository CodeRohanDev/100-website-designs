import Link from "next/link";
import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-r from-blue-900 to-red-900">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl md:text-7xl font-black mb-6">
                        ABOUT VICTORY LEGAL
                    </h1>
                    <p className="text-3xl max-w-3xl font-bold">
                        Aggressive personal injury attorneys fighting for maximum compensation
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-5xl font-black mb-6 text-gray-900">OUR MISSION</h2>
                            <div className="w-24 h-2 bg-red-600 mb-6"></div>
                            <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                Victory Legal was founded on one principle: injured victims deserve aggressive representation and maximum compensation.
                            </p>
                            <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                Insurance companies have teams of lawyers working to pay you as little as possible. You need fighters in your corner who will level the playing field.
                            </p>
                            <p className="text-xl text-gray-700 leading-relaxed">
                                We've recovered over $500 million for our clients because we fight harder, prepare better, and never back down.
                            </p>
                        </div>
                        <div className="relative h-[500px] shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80"
                                alt="Our Team"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-black mb-4 text-gray-900">WHY WE WIN</h2>
                        <div className="w-32 h-2 bg-red-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "AGGRESSIVE ADVOCACY",
                                desc: "We fight hard for every dollar you deserve. Insurance companies know we mean business.",
                                icon: "⚡"
                            },
                            {
                                title: "TRIAL EXPERIENCE",
                                desc: "We're not afraid to go to court. Our trial record speaks for itself.",
                                icon: "⚖️"
                            },
                            {
                                title: "CLIENT FOCUSED",
                                desc: "You're not just a case number. We treat you like family and fight for your future.",
                                icon: "❤️"
                            },
                            {
                                title: "NO FEES UNLESS WE WIN",
                                desc: "You pay nothing upfront. We only get paid when you get paid.",
                                icon: "💰"
                            },
                            {
                                title: "24/7 AVAILABILITY",
                                desc: "Call us anytime. We're always ready to fight for you.",
                                icon: "📞"
                            },
                            {
                                title: "PROVEN RESULTS",
                                desc: "$500M+ recovered. 98% success rate. We get results.",
                                icon: "🏆"
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-gray-50 p-8 border-l-4 border-blue-800 hover:shadow-xl transition">
                                <div className="text-5xl mb-4">{value.icon}</div>
                                <h3 className="text-2xl font-black mb-4 text-gray-900">{value.title}</h3>
                                <p className="text-gray-600 leading-relaxed font-medium">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-blue-900 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "$500M+", label: "RECOVERED FOR CLIENTS" },
                            { number: "98%", label: "SUCCESS RATE" },
                            { number: "1000+", label: "CASES WON" },
                            { number: "24/7", label: "AVAILABLE" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center border-4 border-red-600 p-8">
                                <div className="text-6xl font-black mb-2 text-red-500">{stat.number}</div>
                                <div className="font-bold text-xl">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-black mb-6 text-gray-900">READY TO WIN YOUR CASE?</h2>
                    <p className="text-2xl mb-10 text-gray-600 font-bold">
                        FREE CONSULTATION • NO FEES UNLESS WE WIN
                    </p>
                    <a href="tel:5559462273" className="inline-block bg-red-600 text-white px-12 py-5 font-black hover:bg-red-700 transition text-2xl">
                        CALL (555) WIN-CASE
                    </a>
                </div>
            </section>
        </div>
    );
}
