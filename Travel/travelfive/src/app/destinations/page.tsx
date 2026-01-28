import Link from "next/link";
import Image from "next/image";

export default function Destinations() {
    const destinations = [
        { img: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80", title: "Ancient Rome", era: "753 BC - 476 AD" },
        { img: "https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&q=80", title: "Egyptian Pyramids", era: "2580 BC - 2560 BC" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Machu Picchu", era: "1450 AD" },
        { img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80", title: "Medieval Castles", era: "5th - 15th Century" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Viking Heritage", era: "8th - 11th Century" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Ancient Greece", era: "800 BC - 146 BC" }
    ];

    return (
        <div className="min-h-screen bg-stone-100">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-serif font-bold mb-4 text-stone-900">Historical Destinations</h1>
                        <p className="text-2xl text-stone-600">UNESCO World Heritage Sites & Cultural Treasures</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {destinations.map((dest, i) => (
                            <div key={i} className="group relative aspect-[3/4] overflow-hidden border-4 border-amber-600">
                                <Image src={dest.img} alt={dest.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/50 to-transparent">
                                    <div className="absolute bottom-0 left-0 right-0 p-8 border-t-4 border-amber-600">
                                        <h3 className="text-amber-100 text-3xl font-serif font-bold mb-2">{dest.title}</h3>
                                        <p className="text-amber-500 font-semibold">{dest.era}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
