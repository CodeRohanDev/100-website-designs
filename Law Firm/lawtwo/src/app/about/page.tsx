import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-6 text-gray-900">About Our Firm</h1>
                    <div className="w-24 h-1 bg-emerald-600 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Dedicated to helping families navigate life's most challenging transitions with compassion and expertise
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-xl">
                            <Image
                                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80"
                                alt="Law Office"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Story</h2>
                            <div className="w-24 h-1 bg-emerald-600 mb-6"></div>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                Harmony Family Law was founded in 2001 with a simple mission: to provide compassionate, effective legal representation to families during their most difficult times.
                            </p>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                Over the past 25 years, we've helped thousands of families navigate divorce, custody disputes, and other family law matters. Our approach combines legal expertise with genuine empathy and understanding.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We believe that even in conflict, families deserve respect, dignity, and solutions that prioritize the well-being of children and all family members.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 bg-emerald-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Core Values</h2>
                        <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "❤️",
                                title: "Compassion",
                                desc: "We understand the emotional challenges of family law and treat every client with empathy and respect"
                            },
                            {
                                icon: "🎯",
                                title: "Excellence",
                                desc: "We're committed to providing the highest quality legal representation and achieving the best outcomes"
                            },
                            {
                                icon: "🤝",
                                title: "Integrity",
                                desc: "We operate with honesty, transparency, and the highest ethical standards in all we do"
                            },
                            {
                                icon: "👨‍👩‍👧‍👦",
                                title: "Family Focus",
                                desc: "Children and family well-being are at the center of everything we do"
                            },
                            {
                                icon: "💪",
                                title: "Advocacy",
                                desc: "We're fierce advocates for our clients' rights and interests when it matters most"
                            },
                            {
                                icon: "🕊️",
                                title: "Peace",
                                desc: "We seek collaborative solutions whenever possible to minimize conflict and stress"
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-white p-8 rounded-xl text-center">
                                <div className="text-5xl mb-4">{value.icon}</div>
                                <h3 className="text-2xl font-semibold mb-4 text-emerald-700">{value.title}</h3>
                                <p className="text-gray-600">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Community */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">Community Involvement</h2>
                        <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Pro Bono Services",
                                desc: "We provide free legal services to families in need who cannot afford representation"
                            },
                            {
                                title: "Family Support Programs",
                                desc: "We partner with local organizations to support families going through transitions"
                            },
                            {
                                title: "Educational Workshops",
                                desc: "We offer free workshops on family law topics to help educate our community"
                            },
                            {
                                title: "Child Advocacy",
                                desc: "We support programs that protect children's rights and well-being"
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-emerald-50 p-8 rounded-xl">
                                <h3 className="text-2xl font-semibold mb-4 text-emerald-700">{item.title}</h3>
                                <p className="text-gray-700">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
