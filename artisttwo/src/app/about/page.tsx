import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-blue-600 font-light mb-4 tracking-widest">ABOUT ME</p>
                    <h1 className="text-6xl font-light text-gray-900 mb-6">Creating Through Simplicity</h1>
                    <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
                        Artist, Designer, Minimalist
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative h-[600px]">
                            <Image
                                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80"
                                alt="Artist"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-5xl font-light text-gray-900 mb-8">My Philosophy</h2>
                            <p className="text-gray-600 font-light text-lg mb-6 leading-relaxed">
                                I believe in the power of minimalism - where less is more, and every element serves a purpose. My work focuses on clean lines, thoughtful composition, and timeless elegance.
                            </p>
                            <p className="text-gray-600 font-light text-lg mb-6 leading-relaxed">
                                With over a decade of experience in art and design, I've developed a unique approach that combines modern aesthetics with classical principles. Each piece is carefully crafted to create visual harmony and emotional resonance.
                            </p>
                            <p className="text-gray-600 font-light text-lg mb-8 leading-relaxed">
                                My goal is to create art that enhances spaces without overwhelming them, pieces that become part of the environment while maintaining their distinct character.
                            </p>
                            <div className="flex gap-4">
                                <Link href="/portfolio" className="bg-blue-600 text-white px-8 py-4 hover:bg-blue-700 transition font-light">
                                    View Work
                                </Link>
                                <Link href="/contact" className="border-2 border-blue-600 text-blue-600 px-8 py-4 hover:bg-blue-50 transition font-light">
                                    Hire Me
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Expertise</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {[
                            { skill: "Digital Art", level: "95%" },
                            { skill: "Photography", level: "90%" },
                            { skill: "Painting", level: "85%" },
                            { skill: "Mixed Media", level: "88%" },
                            { skill: "Art Direction", level: "92%" },
                            { skill: "Illustration", level: "87%" },
                            { skill: "Concept Design", level: "90%" },
                            { skill: "Installation", level: "83%" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <h3 className="text-xl font-light mb-4 text-gray-900">{item.skill}</h3>
                                <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                                    <div className="bg-blue-600 h-full" style={{ width: item.level }}></div>
                                </div>
                                <p className="text-blue-600 text-sm mt-2 font-light">{item.level}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Experience & Education</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div>
                            <h3 className="text-3xl font-light mb-12 text-blue-600">Experience</h3>
                            <div className="space-y-12">
                                {[
                                    { year: "2020 - Present", title: "Freelance Artist", desc: "Creating minimalist artwork for clients worldwide" },
                                    { year: "2018 - 2020", title: "Art Director", desc: "Led creative direction for major brand campaigns" },
                                    { year: "2015 - 2018", title: "Visual Designer", desc: "Designed visual content for digital platforms" }
                                ].map((exp, i) => (
                                    <div key={i} className="border-l-2 border-blue-600 pl-8">
                                        <p className="text-blue-600 font-light mb-2">{exp.year}</p>
                                        <h4 className="text-2xl font-light mb-2 text-gray-900">{exp.title}</h4>
                                        <p className="text-gray-600 font-light">{exp.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-3xl font-light mb-12 text-blue-600">Education</h3>
                            <div className="space-y-12">
                                {[
                                    { year: "2015", title: "MFA in Fine Arts", desc: "School of Visual Arts, New York" },
                                    { year: "2013", title: "BFA in Graphic Design", desc: "Rhode Island School of Design" },
                                    { year: "2012", title: "Digital Art Certificate", desc: "Parsons School of Design" }
                                ].map((edu, i) => (
                                    <div key={i} className="border-l-2 border-blue-600 pl-8">
                                        <p className="text-blue-600 font-light mb-2">{edu.year}</p>
                                        <h4 className="text-2xl font-light mb-2 text-gray-900">{edu.title}</h4>
                                        <p className="text-gray-600 font-light">{edu.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Recognition</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Best Minimalist Artist 2025", org: "International Art Awards" },
                            { title: "Excellence in Design", org: "Creative Guild 2024" },
                            { title: "Emerging Artist Award", org: "Art Foundation 2023" },
                            { title: "Innovation in Art", org: "Design Council 2023" },
                            { title: "People's Choice Award", org: "Art Expo 2022" },
                            { title: "Outstanding Portfolio", org: "Visual Arts Society 2022" }
                        ].map((award, i) => (
                            <div key={i} className="text-center p-8 bg-white">
                                <div className="w-16 h-16 bg-blue-600 mx-auto mb-6"></div>
                                <h3 className="text-xl font-light mb-2 text-gray-900">{award.title}</h3>
                                <p className="text-gray-600 font-light">{award.org}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 bg-blue-600 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-white mb-8">Let's Work Together</h2>
                    <p className="text-xl text-blue-100 font-light mb-12">Ready to start your next project?</p>
                    <Link href="/contact" className="inline-block bg-white text-blue-600 px-12 py-4 hover:bg-gray-100 transition font-light">
                        Contact Me
                    </Link>
                </div>
            </section>
        </div>
    );
}
