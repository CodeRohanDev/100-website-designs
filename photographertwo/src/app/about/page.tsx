import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* Hero */}
            <section className="py-24 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-serif mb-6 text-stone-800">About Me</h1>
                    <p className="text-xl text-stone-600">Photographer & Storyteller</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative h-[600px] rounded-lg overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                                alt="Photographer"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-4xl font-serif mb-6 text-stone-800">My Story</h2>
                            <p className="text-lg text-stone-700 mb-6 leading-relaxed">
                                I fell in love with photography during a backpacking trip through national parks. There, surrounded by nature's beauty, I discovered the power of capturing authentic moments in their natural state.
                            </p>
                            <p className="text-lg text-stone-700 mb-6 leading-relaxed">
                                For the past 8 years, I've dedicated myself to creating photographs that feel genuine and timeless. I believe the best images come from real connections, not forced poses.
                            </p>
                            <p className="text-lg text-stone-700 mb-8 leading-relaxed">
                                My work is inspired by natural light, honest emotions, and the beauty found in everyday moments. I'm based in the Pacific Northwest, where the stunning landscapes constantly remind me why I love what I do.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="py-24 bg-amber-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-serif mb-6 text-stone-800">My Philosophy</h2>
                    <p className="text-xl text-stone-700 leading-relaxed italic">
                        "Photography should feel natural, not staged. My goal is to capture you as you truly are - comfortable, genuine, and beautiful in your own way. The best photographs happen when you forget the camera is there."
                    </p>
                </div>
            </section>

            {/* Approach */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-serif text-center mb-16 text-stone-800">My Approach</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Natural Light", desc: "I work primarily with natural light to create warm, authentic images that feel timeless" },
                            { title: "Relaxed Sessions", desc: "No stiff poses or awkward moments. We'll move naturally and capture real interactions" },
                            { title: "Storytelling", desc: "Every session tells a story. I focus on the emotions and connections that make your story unique" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <h3 className="text-2xl font-serif mb-4 text-stone-800">{item.title}</h3>
                                <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-stone-800 text-stone-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-serif mb-6">Let's Work Together</h2>
                    <p className="text-xl mb-12 text-stone-300">
                        Ready to capture your story naturally?
                    </p>
                    <Link href="/contact" className="inline-block bg-amber-700 text-white px-12 py-4 hover:bg-amber-800 transition">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
