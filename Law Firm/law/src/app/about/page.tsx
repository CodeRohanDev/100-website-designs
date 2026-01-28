import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-6">About Our Firm</h1>
                    <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
                    <p className="text-xl max-w-3xl mx-auto">
                        A legacy of excellence in legal representation since 1975
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-slate-900">Our Story</h2>
                            <div className="w-24 h-1 bg-amber-600 mb-6"></div>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                Founded in 1975, Sterling & Associates has grown from a small practice to one of the region's most respected corporate law firms. Our commitment to excellence and client service has remained unwavering throughout our history.
                            </p>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                We combine deep legal expertise with practical business acumen to deliver strategic solutions that protect our clients' interests and advance their goals.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Our team of experienced attorneys brings diverse backgrounds and specialized knowledge to every matter, ensuring comprehensive representation across all practice areas.
                            </p>
                        </div>
                        <div className="relative h-[600px]">
                            <Image
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                                alt="Law Office"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-slate-900">Our Core Values</h2>
                        <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Integrity", desc: "We uphold the highest ethical standards in all our dealings" },
                            { title: "Excellence", desc: "We strive for superior results in every case we handle" },
                            { title: "Client Focus", desc: "Your success is our priority, and we're committed to your goals" },
                            { title: "Innovation", desc: "We embrace modern solutions while respecting legal traditions" },
                            { title: "Collaboration", desc: "We work as a team to leverage our collective expertise" },
                            { title: "Community", desc: "We give back through pro bono work and community service" }
                        ].map((value, i) => (
                            <div key={i} className="bg-white p-8 border-l-4 border-amber-600">
                                <h3 className="text-2xl font-bold mb-4 text-slate-900">{value.title}</h3>
                                <p className="text-gray-600">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Recognition */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-slate-900">Recognition & Awards</h2>
                        <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { award: "Best Law Firm 2025", org: "Legal Excellence Awards" },
                            { award: "Top Corporate Law Practice", org: "Business Law Journal" },
                            { award: "Client Choice Award", org: "International Law Review" },
                            { award: "Pro Bono Service Recognition", org: "State Bar Association" }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-6 bg-slate-50 p-6">
                                <div className="w-16 h-16 bg-amber-600 flex items-center justify-center text-white text-2xl font-bold">
                                    ★
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">{item.award}</h3>
                                    <p className="text-gray-600">{item.org}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
