import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen bg-amber-50">
            {/* Hero */}
            <section className="py-20 bg-amber-900 text-amber-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-serif font-bold mb-6">About the Artist</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
                    <p className="text-2xl font-serif italic">A Journey Through Time and Art</p>
                </div>
            </section>

            {/* Story */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="border-8 border-double border-amber-800 p-4 bg-amber-50">
                            <div className="relative h-[600px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                                    alt="Artist"
                                    fill
                                    className="object-cover sepia-[0.3]"
                                />
                            </div>
                        </div>
                        <div>
                            <h2 className="text-5xl font-serif font-bold mb-6 text-amber-900">My Story</h2>
                            <div className="w-24 h-1 bg-amber-800 mb-6"></div>
                            <p className="text-lg text-amber-800 font-serif mb-6 leading-relaxed">
                                From a young age, I was captivated by the works of the Old Masters. The way they captured light, emotion, and timeless beauty inspired me to pursue a path in classical art.
                            </p>
                            <p className="text-lg text-amber-800 font-serif mb-6 leading-relaxed">
                                I studied traditional techniques at the Academy of Fine Arts, learning the methods that have been passed down through generations. My work is a continuation of this rich artistic heritage.
                            </p>
                            <p className="text-lg text-amber-800 font-serif mb-8 leading-relaxed">
                                Today, I create pieces that honor the past while speaking to the present, bringing the elegance of vintage aesthetics into contemporary spaces.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="py-20 bg-amber-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="border-8 border-double border-amber-800 p-12 bg-white">
                        <div className="text-6xl mb-6 text-amber-900">"</div>
                        <p className="text-2xl font-serif italic text-amber-800 mb-6">
                            True art is timeless. It transcends trends and speaks to the soul across generations. My mission is to create works that will be cherished for years to come.
                        </p>
                        <div className="w-24 h-1 bg-amber-800 mx-auto"></div>
                    </div>
                </div>
            </section>

            {/* Education & Experience */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-serif font-bold text-center mb-4 text-amber-900">Education & Experience</h2>
                    <div className="w-24 h-1 bg-amber-800 mx-auto mb-16"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="border-4 border-amber-800 p-8 bg-amber-50">
                            <h3 className="text-2xl font-serif font-bold mb-4 text-amber-900">Education</h3>
                            <div className="space-y-4 font-serif text-amber-800">
                                <div>
                                    <p className="font-bold">Master of Fine Arts</p>
                                    <p className="italic">Academy of Classical Arts, 2012</p>
                                </div>
                                <div>
                                    <p className="font-bold">Bachelor of Arts</p>
                                    <p className="italic">Institute of Traditional Painting, 2009</p>
                                </div>
                                <div>
                                    <p className="font-bold">Apprenticeship</p>
                                    <p className="italic">Master Painter Studio, 2007-2009</p>
                                </div>
                            </div>
                        </div>
                        <div className="border-4 border-amber-800 p-8 bg-amber-50">
                            <h3 className="text-2xl font-serif font-bold mb-4 text-amber-900">Exhibitions</h3>
                            <div className="space-y-4 font-serif text-amber-800">
                                <div>
                                    <p className="font-bold">Solo Exhibition</p>
                                    <p className="italic">Heritage Gallery, 2024</p>
                                </div>
                                <div>
                                    <p className="font-bold">Group Show</p>
                                    <p className="italic">Classical Arts Museum, 2023</p>
                                </div>
                                <div>
                                    <p className="font-bold">Featured Artist</p>
                                    <p className="italic">Vintage Arts Fair, 2022</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-amber-900 text-amber-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-serif font-bold mb-6">Work With Me</h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
                    <p className="text-xl font-serif mb-8">
                        Interested in commissioning a piece or learning more about my work?
                    </p>
                    <Link href="/contact" className="inline-block bg-amber-50 text-amber-900 px-12 py-4 text-lg font-serif hover:bg-amber-100 transition border-2 border-amber-50">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
