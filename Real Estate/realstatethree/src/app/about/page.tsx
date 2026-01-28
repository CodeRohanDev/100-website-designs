import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center bg-gray-900">
                <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80" alt="About" fill className="object-cover opacity-30" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold text-white mb-4">About <span className="text-emerald-500">Capital Investments</span></h1>
                    <p className="text-xl text-gray-300">25+ years of commercial real estate excellence</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-5xl font-bold mb-6 text-gray-900">Our Story</h2>
                            <p className="text-lg text-gray-600 mb-4">
                                Founded in 2001, Capital Investments has grown to become one of the nation's leading commercial real estate investment firms. With over $2.5 billion in assets under management, we specialize in identifying and acquiring premium commercial properties that deliver exceptional returns for our investors.
                            </p>
                            <p className="text-lg text-gray-600 mb-4">
                                Our team of seasoned professionals brings decades of combined experience in commercial real estate acquisition, development, and management. We focus on strategic markets and asset classes that offer the best risk-adjusted returns.
                            </p>
                            <p className="text-lg text-gray-600">
                                From office towers to industrial complexes, retail centers to multifamily developments, we maintain a diversified portfolio that has consistently outperformed market benchmarks.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-lg overflow-hidden border-4 border-emerald-500">
                            <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" alt="Our Story" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { number: "$2.5B", label: "Assets Under Management" },
                            { number: "150+", label: "Properties Owned" },
                            { number: "8.5%", label: "Average Annual ROI" },
                            { number: "25+", label: "Years in Business" }
                        ].map((stat, i) => (
                            <div key={i} className="p-6">
                                <div className="text-5xl font-bold text-emerald-500 mb-2">{stat.number}</div>
                                <div className="text-gray-400 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Approach */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 text-gray-900">Our Investment Approach</h2>
                        <p className="text-xl text-gray-600">Strategic, data-driven commercial real estate investing</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "🎯",
                                title: "Strategic Selection",
                                desc: "We focus on prime locations in high-growth markets with strong economic fundamentals and demographic trends."
                            },
                            {
                                icon: "📊",
                                title: "Data-Driven Analysis",
                                desc: "Every investment undergoes rigorous financial modeling and market analysis to ensure optimal risk-adjusted returns."
                            },
                            {
                                icon: "🏢",
                                title: "Active Management",
                                desc: "Our experienced property management team maximizes asset value through strategic leasing and operational excellence."
                            },
                            {
                                icon: "💼",
                                title: "Diversification",
                                desc: "We maintain a balanced portfolio across multiple asset classes and geographic markets to minimize risk."
                            },
                            {
                                icon: "🤝",
                                title: "Partnership Focus",
                                desc: "We build long-term relationships with institutional investors, family offices, and high-net-worth individuals."
                            },
                            {
                                icon: "📈",
                                title: "Value Creation",
                                desc: "Through strategic repositioning and capital improvements, we unlock hidden value in every property."
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-gray-900 p-8 rounded-lg border-2 border-emerald-500 hover:shadow-xl transition">
                                <div className="text-6xl mb-4">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-3 text-emerald-500">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 text-gray-900">Leadership Team</h2>
                        <p className="text-xl text-gray-600">Experienced professionals driving our success</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
                                name: "Michael Chen",
                                title: "CEO & Founder",
                                bio: "25+ years in commercial real estate. Former VP at Goldman Sachs Real Estate."
                            },
                            {
                                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
                                name: "Sarah Rodriguez",
                                title: "Chief Investment Officer",
                                bio: "20+ years experience. MBA from Wharton. Specializes in office and retail."
                            },
                            {
                                img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
                                name: "David Thompson",
                                title: "Head of Acquisitions",
                                bio: "15+ years sourcing deals. $1B+ in transactions closed. Industrial expert."
                            }
                        ].map((member, i) => (
                            <div key={i} className="bg-white rounded-lg overflow-hidden shadow-lg border-2 border-gray-200 hover:border-emerald-500 transition">
                                <div className="relative h-80">
                                    <Image src={member.img} alt={member.name} fill className="object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-1 text-gray-900">{member.name}</h3>
                                    <p className="text-emerald-600 font-semibold mb-3">{member.title}</p>
                                    <p className="text-gray-600">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-emerald-500">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold text-gray-900 mb-6">Partner With Us</h2>
                    <p className="text-xl text-gray-800 mb-8">Join our network of successful commercial real estate investors</p>
                    <Link href="/contact" className="inline-block bg-gray-900 text-emerald-500 px-12 py-4 font-bold hover:bg-gray-800 transition">
                        GET STARTED
                    </Link>
                </div>
            </section>
        </div>
    );
}
