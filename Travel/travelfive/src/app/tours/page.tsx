import Link from "next/link";
import Image from "next/image";

export default function Tours() {
    const tours = [
        { img: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80", title: "Classical Rome & Greece", days: "14 Days", era: "Ancient Civilizations" },
        { img: "https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&q=80", title: "Mysteries of Egypt", days: "12 Days", era: "Pharaonic Era" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Inca Empire Trail", days: "10 Days", era: "Pre-Columbian" },
        { img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80", title: "Medieval Europe", days: "16 Days", era: "Middle Ages" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Viking Saga", days: "11 Days", era: "Norse Heritage" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Ancient Athens", days: "8 Days", era: "Classical Greece" }
    ];

    return (
        <div className="min-h-screen bg-stone-100">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-serif font-bold mb-4 text-stone-900">Historical Tours</h1>
                        <p className="text-2xl text-stone-600">Expert-led cultural journeys</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {tours.map((tour, i) => (
                            <div key={i} className="bg-stone-900 border-4 border-amber-600 overflow-hidden hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={tour.img} alt={tour.title} fill className="object-cover" />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-3xl font-serif font-bold mb-3 text-amber-500">{tour.title}</h3>
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-stone-400">📅 {tour.days}</span>
                                        <span className="text-amber-600 font-bold">🏛️ {tour.era}</span>
                                    </div>
                                    <Link href="/contact" className="block w-full bg-amber-600 text-stone-900 px-8 py-3 font-bold hover:bg-amber-700 transition text-center border-2 border-amber-600">
                                        INQUIRE NOW
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
