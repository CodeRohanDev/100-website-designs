import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-neutral-50">
            {/* Hero */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-serif italic mb-6 text-rose-900">About Me</h1>
                    <div className="w-24 h-px bg-rose-800 mx-auto mb-4"></div>
                    <p className="text-xl text-neutral-600">Photographer & Artist</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-24 bg-neutral-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-5xl font-serif italic mb-6 text-rose-900">My Story</h2>
                            <div className="w-24 h-px bg-rose-800 mb-6"></div>
                            <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                                My journey in photography began with a deep appreciation for classical art and timeless beauty. I studied fine art photography and developed a style that honors traditional techniques while embracing modern sensibilities.
                            </p>
                            <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                                For over 12 years, I've had the privilege of working with discerning clients who value elegance, sophistication, and artistry in their photography.
                            </p>
                            <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
                                Every photograph I create is crafted with meticulous attention to detail, ensuring that each image is not just a moment captured, but a work of art that will be treasured for generations.
                            </p>
                        </div>
                        <div className="relative h-[700px]">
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

            {/* Philosophy */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-serif italic mb-6 text-rose-900">My Philosophy</h2>
                    <div className="w-24 h-px bg-rose-800 mx-auto mb-8"></div>
                    <p className="text-xl text-neutral-700 leading-relaxed italic">
                        "True elegance is timeless. My goal is to create photographs that transcend trends, capturing the essence of beauty, grace, and emotion in a way that will remain meaningful for decades to come."
                    </p>
                </div>
            </section>

            {/* Approach */}
            <section className="py-24 bg-neutral-100">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-serif italic text-center mb-16 text-rose-900">My Approach</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Timeless Elegance", desc: "I focus on creating images that embody classic beauty and will remain relevant for generations" },
                            { title: "Refined Technique", desc: "Every aspect is carefully considered, from composition to lighting to post-processing" },
                            { title: "Personal Service", desc: "I work closely with each client to ensure their vision is realized with sophistication" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <h3 className="text-2xl font-serif italic mb-4 text-rose-900">{item.title}</h3>
                                <p className="text-neutral-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-serif italic text-center mb-16 text-rose-900">Experience</h2>
                    <div className="space-y-8">
                        {[
                            { year: "2012-Present", title: "Professional Photographer", desc: "Specializing in elegant weddings, refined portraits, and distinguished events" },
                            { year: "2015-2024", title: "Published Work", desc: "Featured in luxury wedding and lifestyle publications" },
                            { year: "2010-2012", title: "Fine Art Photography", desc: "Studied classical photography techniques and fine art" }
                        ].map((exp, i) => (
                            <div key={i} className="bg-neutral-50 p-8 border border-rose-900/10">
                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                    <div className="border-2 border-rose-800 text-rose-800 px-6 py-3 font-medium text-center">
                                        {exp.year}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-serif italic text-rose-900 mb-2">{exp.title}</h3>
                                        <p className="text-neutral-600">{exp.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-rose-950 text-neutral-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-serif italic mb-6">Work With Me</h2>
                    <div className="w-24 h-px bg-rose-700 mx-auto mb-6"></div>
                    <p className="text-xl mb-12 text-neutral-300">
                        Let's create something timeless together
                    </p>
                    <Link href="/contact" className="inline-block border-2 border-neutral-50 text-neutral-50 px-12 py-4 hover:bg-neutral-50 hover:text-rose-900 transition">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
