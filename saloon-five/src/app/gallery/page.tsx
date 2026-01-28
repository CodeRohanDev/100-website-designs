import Image from "next/image";

export default function Gallery() {
    const images = [
        "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80",
        "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=800&q=80",
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
        "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=800&q=80",
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
        "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
        "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80",
        "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80",
        "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80",
        "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80",
        "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=800&q=80",
        "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&q=80"
    ];

    return (
        <div className="min-h-screen bg-[#F5F5F5] py-20">
            <div className="max-w-7xl mx-auto px-4">
                <h1 className="text-5xl font-bold text-center mb-4 text-[#333333] tracking-wider">GALLERY</h1>
                <p className="text-center text-xl text-gray-600 mb-12 font-light">Showcasing our finest work and transformations</p>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {images.map((src, i) => (
                        <div key={i} className="aspect-square relative overflow-hidden shadow-lg hover:shadow-xl transition group">
                            <Image
                                src={src}
                                alt={`Gallery image ${i + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 transition duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
