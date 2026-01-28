import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-light mb-6 tracking-widest text-gray-900">ABOUT ME</h1>
                    <div className="w-16 h-px bg-gray-900 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600 font-light">Photographer & Visual Storyteller</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative h-[700px]">
                            <Image
                                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                                alt="Photographer"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-4xl font-light mb-6 tracking-widest text-gray-900">MY JOURNEY</h2>
                            <div className="w-16 h-px bg-gray-900 mb-6"></div>
                            <p className="text-lg text-gray-600 font-light mb-6 leading-relaxed">
                                Photography has been my passion for over a decade. What started as a hobby quickly evolved into a professional career dedicated to capturing life's most meaningful moments.
                            </p>
                            <p className="text-lg text-gray-600 font-light mb-6 leading-relaxed">
                                I believe that every photograph should tell a story, evoke emotion, and preserve memories that last a lifetime. My approach combines technical precision with artistic sensitivity.
                            </p>
                            <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
                                Based in the heart of the city, I work with clients locally and internationally, bringing the same level of dedication and creativity to every project.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-light mb-6 tracking-widest text-gray-900">MY PHILOSOPHY</h2>
                    <div className="w-16 h-px bg-gray-900 mx-auto mb-8"></div>
                    <p className="text-xl text-gray-600 font-light leading-relaxed italic">
                        "Great photography is not about the camera, but about the connection between the photographer and the subject. It's about capturing authentic moments that reveal the true essence of a person, place, or event."
                    </p>
                </div>
            </section>

            {/* Experience */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-light text-center mb-4 tracking-widest text-gray-900">EXPERIENCE</h2>
                    <div className="w-16 h-px bg-gray-900 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-2xl font-light mb-6 tracking-wide text-gray-900">Professional Background</h3>
                            <div className="space-y-4 text-gray-600 font-light">
                                <p>• 10+ years professional photography experience</p>
                                <p>• 500+ weddings and events photographed</p>
                                <p>• Featured in major photography publications</p>
                                <p>• Award-winning portfolio</p>
                                <p>• International client base</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-light mb-6 tracking-wide text-gray-900">Specializations</h3>
                            <div className="space-y-4 text-gray-600 font-light">
                                <p>• Wedding Photography</p>
                                <p>• Portrait Photography</p>
                                <p>• Event Coverage</p>
                                <p>• Corporate Photography</p>
                                <p>• Lifestyle & Editorial</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-gray-900 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-light mb-6 tracking-widest">LET'S WORK TOGETHER</h2>
                    <div className="w-16 h-px bg-white mx-auto mb-6"></div>
                    <p className="text-xl font-light mb-12 text-gray-300">
                        Ready to create something beautiful?
                    </p>
                    <Link href="/contact" className="inline-block border-2 border-white text-white px-12 py-4 font-light hover:bg-white hover:text-gray-900 transition tracking-wide">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
