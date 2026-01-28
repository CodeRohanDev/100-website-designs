import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-coral-50">
            {/* Hero */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold mb-6 text-gray-900">About Me</h1>
                    <p className="text-xl text-gray-600">Creative photographer & visual storyteller</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-5xl font-bold mb-6 text-gray-900">My Creative Journey</h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                My journey into photography began with a love for art and storytelling. I studied fine arts before discovering that photography was the perfect medium to combine my creative vision with technical skill.
                            </p>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                For the past 7 years, I've been creating images that go beyond documentation—they're artistic expressions that capture emotion, energy, and unique perspectives.
                            </p>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                I believe every project is an opportunity to create something extraordinary. Whether it's a wedding, portrait session, or brand shoot, I bring creativity and passion to every frame.
                            </p>
                        </div>
                        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                                alt="Photographer"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Approach */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">My Approach</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Creative Vision", desc: "I see beyond the obvious, finding unique angles and perspectives that make images stand out", gradient: "from-teal-500 to-cyan-500" },
                            { title: "Artistic Style", desc: "My background in fine arts influences every shot, creating images that are both beautiful and meaningful", gradient: "from-coral-500 to-pink-500" },
                            { title: "Personal Connection", desc: "I take time to understand your story, ensuring the final images truly reflect who you are", gradient: "from-purple-500 to-indigo-500" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className={`w-20 h-20 bg-gradient-to-r ${item.gradient} rounded-2xl mx-auto mb-6`}></div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-900">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Experience</h2>
                    <div className="space-y-6">
                        {[
                            { year: "2018-Present", title: "Professional Photographer", desc: "Creating artistic images for clients worldwide" },
                            { year: "2020-2023", title: "Gallery Exhibitions", desc: "Featured in 10+ art galleries and photography shows" },
                            { year: "2017-2018", title: "Fine Arts Degree", desc: "Studied visual arts and photography" }
                        ].map((exp, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg">
                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                    <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-3 rounded-full font-bold text-center">
                                        {exp.year}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                                        <p className="text-gray-600">{exp.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold mb-6">Let's Create Together</h2>
                    <p className="text-xl mb-12 text-teal-100">
                        Ready to start your creative project?
                    </p>
                    <Link href="/contact" className="inline-block bg-white text-teal-600 px-12 py-4 rounded-full hover:shadow-lg transition font-semibold">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
