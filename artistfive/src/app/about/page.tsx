import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-r from-cyan-900 to-pink-900">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-black mb-6 uppercase tracking-tight">ABOUT ME</h1>
                    <p className="text-2xl text-gray-300 uppercase tracking-widest">Digital Visionary</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-20 bg-gradient-to-b from-black to-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative h-[600px] border-2 border-cyan-500">
                            <Image
                                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                                alt="Artist"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                        </div>
                        <div>
                            <div className="inline-block border-2 border-pink-500 px-4 py-1 text-pink-500 font-bold tracking-widest mb-6 text-sm">
                                MY JOURNEY
                            </div>
                            <h2 className="text-5xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                                FROM PIXELS TO FUTURE
                            </h2>
                            <p className="text-xl text-gray-400 mb-6 leading-relaxed">
                                I started creating digital art in 2016, fascinated by the endless possibilities of technology and imagination combined.
                            </p>
                            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                                Today, I specialize in futuristic 3D art, cyberpunk aesthetics, and concept design that pushes the boundaries of what's possible in digital creation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section className="py-20 bg-black border-y-2 border-cyan-500/30">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 uppercase">
                        SKILLS
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { skill: "3D Modeling", level: 95, color: "cyan" },
                            { skill: "Digital Painting", level: 90, color: "pink" },
                            { skill: "Concept Design", level: 92, color: "cyan" },
                            { skill: "Motion Graphics", level: 88, color: "pink" }
                        ].map((item, i) => (
                            <div key={i}>
                                <div className="flex justify-between mb-2">
                                    <span className="text-xl font-black text-white uppercase tracking-wide">{item.skill}</span>
                                    <span className="text-xl font-black text-cyan-400">{item.level}%</span>
                                </div>
                                <div className="h-4 bg-gray-800 border border-cyan-500/30 overflow-hidden">
                                    <div
                                        className={`h-full ${item.color === 'cyan' ? 'bg-gradient-to-r from-cyan-500 to-blue-500' : 'bg-gradient-to-r from-pink-500 to-purple-500'}`}
                                        style={{ width: `${item.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 uppercase">
                        EXPERIENCE
                    </h2>
                    <div className="space-y-8">
                        {[
                            { year: "2020-Present", title: "FREELANCE DIGITAL ARTIST", desc: "Creating futuristic art for global clients" },
                            { year: "2018-2020", title: "3D ARTIST AT TECH STUDIO", desc: "Concept design for games and films" },
                            { year: "2016-2018", title: "DIGITAL ILLUSTRATOR", desc: "Cyberpunk and sci-fi artwork" }
                        ].map((exp, i) => (
                            <div key={i} className="border-2 border-cyan-500/30 p-8 bg-gradient-to-r from-gray-900 to-black hover:border-pink-500 transition">
                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                    <div className="border-2 border-cyan-400 text-cyan-400 px-6 py-3 font-black text-center uppercase tracking-wide">
                                        {exp.year}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">{exp.title}</h3>
                                        <p className="text-gray-400">{exp.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-cyan-900 to-pink-900">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-black text-white mb-6 uppercase">LET'S COLLABORATE</h2>
                    <p className="text-2xl text-gray-300 font-bold mb-8 tracking-wide">READY TO CREATE SOMETHING AMAZING?</p>
                    <Link href="/contact" className="inline-block bg-white text-black px-12 py-5 text-xl font-black hover:shadow-lg hover:shadow-white/50 transition uppercase tracking-wide">
                        Get In Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
