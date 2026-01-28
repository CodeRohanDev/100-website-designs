import Link from "next/link";
import Image from "next/image";

export default function Tours() {
    const tours = [
        { img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80", title: "Costa Rica Eco Adventure", days: "10 Days", impact: "Plants 100 trees" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Norwegian Fjords Green Tour", days: "8 Days", impact: "100% renewable energy" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "New Zealand Zero Waste", days: "14 Days", impact: "Plastic-free journey" },
        { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "Kenya Wildlife Conservation", days: "12 Days", impact: "Supports 5 wildlife projects" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland Renewable Energy Tour", days: "9 Days", impact: "Geothermal powered" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Peru Community Support", days: "11 Days", impact: "70% to local communities" }
    ];

    return (
        <div className="min-h-screen bg-stone-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-emerald-900">Eco-Certified Tours</h1>
                        <p className="text-2xl text-gray-600">Sustainable adventures that give back</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {tours.map((tour, i) => (
                            <div key={i} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                                <div className="relative h-64">
                                    <Image src={tour.img} alt={tour.title} fill className="object-cover" />
                                    <div className="absolute top-4 right-4 bg-lime-400 text-emerald-900 px-4 py-2 rounded-full font-bold">🌿 Eco-Certified</div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-3 text-emerald-900">{tour.title}</h3>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-gray-600">⏱️ {tour.days}</span>
                                        <span className="text-lime-600 font-bold">🌱 {tour.impact}</span>
                                    </div>
                                    <Link href="/contact" className="block w-full bg-emerald-700 text-white px-8 py-3 font-bold hover:bg-emerald-800 transition text-center">
                                        BOOK ECO TOUR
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
