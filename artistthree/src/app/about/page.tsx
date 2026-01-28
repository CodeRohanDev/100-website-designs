import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-black text-white mb-6">ABOUT ME</h1>
                    <p className="text-2xl text-white font-bold">🎨 The Artist Behind The Colors 🌈</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                                alt="Artist"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                MY COLORFUL JOURNEY
                            </h2>
                            <p className="text-xl text-gray-700 font-semibold mb-6">
                                I've been obsessed with colors since I could hold a crayon! 🖍️
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                Growing up, I was that kid who used every color in the box. Now, I'm the artist who believes there's no such thing as "too much color." My work is all about bringing joy, energy, and vibrancy to the world.
                            </p>
                            <p className="text-lg text-gray-600 mb-8">
                                Over the past 8 years, I've created hundreds of pieces that have brightened homes, offices, and public spaces. Each piece is a celebration of color and life!
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section className="py-20 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        MY SKILLS
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { skill: "Color Theory", level: 98, color: "from-red-500 to-orange-500" },
                            { skill: "Digital Art", level: 95, color: "from-purple-500 to-pink-500" },
                            { skill: "Acrylic Painting", level: 92, color: "from-blue-500 to-cyan-500" },
                            { skill: "Mixed Media", level: 90, color: "from-green-500 to-yellow-500" }
                        ].map((item, i) => (
                            <div key={i}>
                                <div className="flex justify-between mb-2">
                                    <span className="text-xl font-black text-gray-800">{item.skill}</span>
                                    <span className="text-xl font-black text-gray-800">{item.level}%</span>
                                </div>
                                <div className="h-6 bg-gray-200 rounded-full overflow-hidden">
                                    <div className={`h-full bg-gradient-to-r ${item.color} rounded-full`} style={{ width: `${item.level}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                        EXPERIENCE
                    </h2>
                    <div className="space-y-8">
                        {[
                            { year: "2018-Present", title: "Freelance Artist", desc: "Creating vibrant custom pieces for clients worldwide" },
                            { year: "2020-2023", title: "Gallery Exhibitions", desc: "Featured in 15+ galleries across the country" },
                            { year: "2019-2021", title: "Mural Artist", desc: "Large-scale colorful installations for businesses" }
                        ].map((exp, i) => (
                            <div key={i} className="bg-gradient-to-r from-purple-100 to-pink-100 p-8 rounded-3xl shadow-lg">
                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-black text-center">
                                        {exp.year}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-gray-800 mb-2">{exp.title}</h3>
                                        <p className="text-lg text-gray-600">{exp.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-black text-white mb-6">LET'S CREATE TOGETHER!</h2>
                    <p className="text-2xl text-white font-bold mb-8">Ready to add some color to your life? 🎨</p>
                    <Link href="/contact" className="inline-block bg-white text-purple-600 px-12 py-5 rounded-full text-xl font-black hover:scale-110 transition transform">
                        GET IN TOUCH
                    </Link>
                </div>
            </section>
        </div>
    );
}
