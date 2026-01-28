import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-slate-950">
            {/* Hero */}
            <section className="py-24 bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold mb-6 text-white">ABOUT US</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
                    <p className="text-xl text-slate-400">Excellence in every frame</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-5xl font-bold mb-6 text-white">OUR STORY</h2>
                            <div className="w-24 h-1 bg-amber-500 mb-6"></div>
                            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                                Elite Lens was founded on the principle that photography should be an art form, not just a service. For over 15 years, we've been the trusted choice for clients who demand nothing but the best.
                            </p>
                            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                                Our team consists of award-winning photographers who have worked with Fortune 500 companies, celebrities, and luxury brands worldwide.
                            </p>
                            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                                We don't just capture moments—we create timeless visual narratives that reflect sophistication, elegance, and distinction.
                            </p>
                        </div>
                        <div className="relative h-[700px]">
                            <Image
                                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                                alt="Photographer"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 border-4 border-amber-500"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 bg-slate-900">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-4 text-white">OUR VALUES</h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Excellence", desc: "We never compromise on quality. Every project receives our full attention and expertise." },
                            { title: "Discretion", desc: "Privacy and professionalism are paramount. Your trust is our priority." },
                            { title: "Innovation", desc: "We stay ahead of trends while maintaining timeless elegance in our work." }
                        ].map((value, i) => (
                            <div key={i} className="text-center">
                                <h3 className="text-2xl font-bold mb-4 text-amber-500">{value.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-4 text-white">EXPERIENCE</h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-slate-900 p-8 border border-amber-500/20">
                            <h3 className="text-2xl font-bold mb-6 text-white">Credentials</h3>
                            <ul className="space-y-3 text-slate-300">
                                <li>• 15+ years professional experience</li>
                                <li>• 50+ international awards</li>
                                <li>• Featured in major publications</li>
                                <li>• Certified master photographer</li>
                                <li>• Global client portfolio</li>
                            </ul>
                        </div>
                        <div className="bg-slate-900 p-8 border border-amber-500/20">
                            <h3 className="text-2xl font-bold mb-6 text-white">Specializations</h3>
                            <ul className="space-y-3 text-slate-300">
                                <li>• Luxury Wedding Photography</li>
                                <li>• Executive & Corporate Portraits</li>
                                <li>• High-End Event Coverage</li>
                                <li>• Editorial & Fashion</li>
                                <li>• Architectural Photography</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-gradient-to-r from-amber-600 to-amber-500">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold text-slate-950 mb-6">WORK WITH US</h2>
                    <p className="text-xl text-slate-900 mb-12 font-medium">
                        Experience the Elite Lens difference
                    </p>
                    <Link href="/contact" className="inline-block bg-slate-950 text-amber-500 px-12 py-4 font-bold hover:bg-slate-900 transition">
                        CONTACT US
                    </Link>
                </div>
            </section>
        </div>
    );
}
