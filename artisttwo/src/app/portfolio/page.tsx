import Image from "next/image";

export default function Portfolio() {
    const works = [
        { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "Minimal Abstract", category: "Digital Art", year: "2025" },
        { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "Clean Lines", category: "Photography", year: "2025" },
        { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "Urban Simplicity", category: "Mixed Media", year: "2024" },
        { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "Color Study", category: "Painting", year: "2024" },
        { img: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&q=80", title: "Natural Forms", category: "Painting", year: "2024" },
        { img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80", title: "Geometric Balance", category: "Digital Art", year: "2024" },
        { img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80", title: "Studio Series", category: "Photography", year: "2023" },
        { img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&q=80", title: "Structured Space", category: "Mixed Media", year: "2023" },
        { img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80", title: "Fluid Minimalism", category: "Painting", year: "2023" },
        { img: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&q=80", title: "Digital Serenity", category: "Digital Art", year: "2023" },
        { img: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&q=80", title: "Urban Moments", category: "Photography", year: "2023" },
        { img: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=800&q=80", title: "Textured Calm", category: "Mixed Media", year: "2023" }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-blue-600 font-light mb-4 tracking-widest">PORTFOLIO</p>
                    <h1 className="text-6xl font-light text-gray-900 mb-6">Selected Works</h1>
                    <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
                        A curated collection of minimalist art and design projects
                    </p>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {works.map((work, i) => (
                            <div key={i} className="group relative aspect-[4/5] overflow-hidden cursor-pointer">
                                <Image
                                    src={work.img}
                                    alt={work.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-blue-300 text-sm font-light mb-2">{work.category} • {work.year}</p>
                                        <h3 className="text-white text-2xl font-light">{work.title}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 bg-gray-50 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-gray-900 mb-8">Interested in Working Together?</h2>
                    <p className="text-xl text-gray-600 font-light mb-12">Let's discuss your project</p>
                    <a href="/contact" className="inline-block bg-blue-600 text-white px-12 py-4 hover:bg-blue-700 transition font-light">
                        Get in Touch
                    </a>
                </div>
            </section>
        </div>
    );
}
