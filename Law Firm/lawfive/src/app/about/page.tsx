import Link from "next/link";
import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-br from-purple-900 to-amber-900">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        About Legacy & Trust Estate Planning
                    </h1>
                    <p className="text-2xl max-w-3xl leading-relaxed">
                        Four decades of excellence in estate planning and elder law
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-stone-900">Our Heritage</h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mb-6"></div>
                            <p className="text-xl text-stone-700 leading-relaxed mb-6">
                                Founded in 1985, Legacy & Trust Estate Planning has been helping Boston families protect their wealth and plan for the future for over 40 years.
                            </p>
                            <p className="text-xl text-stone-700 leading-relaxed mb-6">
                                Our founding attorney, inspired by witnessing families struggle with inadequate estate planning, dedicated his career to ensuring that every family has access to sophisticated estate planning strategies.
                            </p>
                            <p className="text-xl text-stone-700 leading-relaxed">
                                Today, we've helped over 3,000 families preserve more than $2 billion in assets, creating lasting legacies that benefit generations.
                            </p>
                        </div>
                        <div className="relative h-[500px] shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                                alt="Our Office"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-stone-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-stone-900">Our Core Values</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Integrity",
                                desc: "We uphold the highest ethical standards and always act in our clients' best interests. Your trust is our most valuable asset.",
                                icon: "⚖️"
                            },
                            {
                                title: "Excellence",
                                desc: "We pursue excellence in everything we do, staying current with legal developments and employing sophisticated planning strategies.",
                                icon: "🏆"
                            },
                            {
                                title: "Compassion",
                                desc: "We understand that estate planning involves sensitive family matters. We approach every client with empathy and understanding.",
                                icon: "❤️"
                            },
                            {
                                title: "Wisdom",
                                desc: "Four decades of experience have taught us how to navigate complex situations and provide sound counsel.",
                                icon: "📚"
                            },
                            {
                                title: "Confidentiality",
                                desc: "Your privacy is paramount. We maintain the strictest confidentiality in all client matters.",
                                icon: "🔒"
                            },
                            {
                                title: "Legacy",
                                desc: "We're committed to helping you create a lasting legacy that reflects your values and benefits future generations.",
                                icon: "🌟"
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-white p-8 border-l-4 border-purple-700 hover:shadow-lg transition">
                                <div className="text-5xl mb-4">{value.icon}</div>
                                <h3 className="text-2xl font-bold mb-4 text-stone-900">{value.title}</h3>
                                <p className="text-stone-600 leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What Sets Us Apart */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-stone-900">What Sets Us Apart</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-stone-50 p-10 border-l-4 border-purple-700">
                            <h3 className="text-2xl font-bold mb-4 text-purple-800">Specialized Expertise</h3>
                            <p className="text-stone-700 leading-relaxed mb-4">
                                Unlike general practice attorneys, we focus exclusively on estate planning and elder law. This specialization allows us to provide deeper expertise and more sophisticated strategies.
                            </p>
                            <p className="text-stone-700 leading-relaxed">
                                Our attorneys hold advanced certifications and regularly speak at professional conferences.
                            </p>
                        </div>
                        <div className="bg-stone-50 p-10 border-l-4 border-amber-600">
                            <h3 className="text-2xl font-bold mb-4 text-amber-700">Comprehensive Planning</h3>
                            <p className="text-stone-700 leading-relaxed mb-4">
                                We don't just draft documents—we create comprehensive strategies that address taxes, asset protection, healthcare decisions, and family dynamics.
                            </p>
                            <p className="text-stone-700 leading-relaxed">
                                Our holistic approach ensures all aspects of your estate plan work together seamlessly.
                            </p>
                        </div>
                        <div className="bg-stone-50 p-10 border-l-4 border-purple-700">
                            <h3 className="text-2xl font-bold mb-4 text-purple-800">Multigenerational Focus</h3>
                            <p className="text-stone-700 leading-relaxed mb-4">
                                We help families plan across generations, ensuring wealth is preserved and family values are passed down.
                            </p>
                            <p className="text-stone-700 leading-relaxed">
                                Many of our clients' children and grandchildren have become our clients, trusting us with their own estate planning needs.
                            </p>
                        </div>
                        <div className="bg-stone-50 p-10 border-l-4 border-amber-600">
                            <h3 className="text-2xl font-bold mb-4 text-amber-700">Lifetime Relationship</h3>
                            <p className="text-stone-700 leading-relaxed mb-4">
                                We view our client relationships as lifelong partnerships. We're here for you through all of life's changes and transitions.
                            </p>
                            <p className="text-stone-700 leading-relaxed">
                                Regular reviews, priority service, and ongoing guidance are included with every estate plan.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recognition */}
            <section className="py-20 bg-gradient-to-br from-purple-900 to-purple-800 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Recognition & Achievements</h2>
                        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            "Top Estate Planning Firm - Boston Magazine",
                            "Super Lawyers - 15 Years",
                            "Best Lawyers in America",
                            "AV Preeminent Rating - Martindale-Hubbell"
                        ].map((award, i) => (
                            <div key={i} className="text-center p-6 bg-purple-800 bg-opacity-50">
                                <div className="text-4xl mb-4">🏆</div>
                                <p className="font-semibold">{award}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-stone-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "40+", label: "Years of Service" },
                            { number: "3000+", label: "Families Served" },
                            { number: "$2B+", label: "Assets Protected" },
                            { number: "100%", label: "Client Satisfaction" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-5xl font-bold mb-2 text-purple-800">{stat.number}</div>
                                <div className="text-stone-600">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6 text-stone-900">Experience the Legacy & Trust Difference</h2>
                    <p className="text-xl mb-10 text-stone-600">
                        Schedule a consultation to discuss your estate planning needs
                    </p>
                    <Link href="/contact" className="inline-block bg-gradient-to-r from-purple-700 to-amber-600 text-white px-12 py-4 font-bold hover:shadow-lg transition">
                        Contact Us Today
                    </Link>
                </div>
            </section>
        </div>
    );
}
