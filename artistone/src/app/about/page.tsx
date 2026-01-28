import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1920&q=80"
                    alt="About"
                    fill
                    className="object-cover opacity-20"
                />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-6xl font-bold mb-4">ABOUT <span className="text-orange-500">ME</span></h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">Artist, Creator, Visionary</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative h-[600px]">
                            <Image
                                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80"
                                alt="Artist"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 border-4 border-orange-500 -m-6"></div>
                        </div>
                        <div>
                            <h2 className="text-5xl font-bold mb-6">MY <span className="text-orange-500">JOURNEY</span></h2>
                            <p className="text-gray-300 text-lg mb-6">
                                I've been creating art for over a decade, exploring various mediums and styles to express my vision. What started as a childhood passion has evolved into a professional career dedicated to pushing creative boundaries.
                            </p>
                            <p className="text-gray-300 text-lg mb-6">
                                My work is influenced by urban landscapes, abstract concepts, and the interplay of light and shadow. I believe art should evoke emotion, challenge perspectives, and create meaningful connections.
                            </p>
                            <p className="text-gray-300 text-lg mb-8">
                                Each piece I create is a journey of exploration, experimentation, and expression. I'm constantly learning, growing, and refining my craft to deliver work that resonates with viewers.
                            </p>
                            <div className="flex gap-4">
                                <Link href="/portfolio" className="bg-orange-500 text-black px-8 py-3 font-bold hover:bg-orange-600 transition">
                                    VIEW WORK
                                </Link>
                                <Link href="/contact" className="border-2 border-orange-500 text-orange-500 px-8 py-3 font-bold hover:bg-orange-500 hover:text-black transition">
                                    HIRE ME
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16">MY <span className="text-orange-500">EXPERTISE</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                            <div key={i} className="bg-zinc-900 p-6 border-2 border-zinc-800 hover:border-orange-500 transition">
                                <h3 className="text-xl font-bold mb-4">{item.skill}</h3>
                                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                                    <div className="bg-orange-500 h-full" style={{ width: item.level }}></div>
                                </div>
                                <p className="text-orange-500 text-sm mt-2 font-bold">{item.level}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16">EXPERIENCE & <span className="text-orange-500">EDUCATION</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-3xl font-bold mb-8 text-orange-500">Experience</h3>
                            <div className="space-y-8">
                                {[
                                    { year: "2020 - Present", title: "Freelance Artist", desc: "Creating custom artwork for clients worldwide" },
                                    { year: "2018 - 2020", title: "Art Director", desc: "Led creative direction for major brand campaigns" },
                                    { year: "2015 - 2018", title: "Visual Designer", desc: "Designed visual content for digital platforms" }
                                ].map((exp, i) => (
                                    <div key={i} className="border-l-4 border-orange-500 pl-6">
                                        <p className="text-orange-500 font-bold mb-2">{exp.year}</p>
                                        <h4 className="text-2xl font-bold mb-2">{exp.title}</h4>
                                        <p className="text-gray-400">{exp.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold mb-8 text-orange-500">Education</h3>
                            <div className="space-y-8">
                                {[
                                    { year: "2015", title: "MFA in Fine Arts", desc: "School of Visual Arts, New York" },
                                    { year: "2013", title: "BFA in Graphic Design", desc: "Rhode Island School of Design" },
                                    { year: "2012", title: "Digital Art Certificate", desc: "Parsons School of Design" }
                                ].map((edu, i) => (
                                    <div key={i} className="border-l-4 border-orange-500 pl-6">
                                        <p className="text-orange-500 font-bold mb-2">{edu.year}</p>
                                        <h4 className="text-2xl font-bold mb-2">{edu.title}</h4>
                                        <p className="text-gray-400">{edu.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards */}
            <section className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16">AWARDS & <span className="text-orange-500">RECOGNITION</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: "🏆", title: "Best Digital Artist 2025", org: "International Art Awards" },
                            { icon: "⭐", title: "Excellence in Design", org: "Creative Guild 2024" },
                            { icon: "🎨", title: "Emerging Artist Award", org: "Art Foundation 2023" },
                            { icon: "💎", title: "Innovation in Art", org: "Design Council 2023" },
                            { icon: "🌟", title: "People's Choice Award", org: "Art Expo 2022" },
                            { icon: "🎖️", title: "Outstanding Portfolio", org: "Visual Arts Society 2022" }
                        ].map((award, i) => (
                            <div key={i} className="bg-zinc-900 p-8 text-center border-2 border-zinc-800 hover:border-orange-500 transition">
                                <div className="text-6xl mb-4">{award.icon}</div>
                                <h3 className="text-xl font-bold mb-2">{award.title}</h3>
                                <p className="text-gray-400">{award.org}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-black mb-6">LET'S WORK TOGETHER</h2>
                    <p className="text-xl text-black/80 mb-8">Ready to start your next project?</p>
                    <Link href="/contact" className="inline-block bg-black text-orange-500 px-12 py-4 text-lg font-bold hover:bg-zinc-900 transition">
                        CONTACT ME
                    </Link>
                </div>
            </section>
        </div>
    );
}
