import Image from "next/image";
import Link from "next/link";

export default function Amenities() {
    const amenities = [
        { name: "Historic Library", description: "Floor-to-ceiling bookshelves with rare first editions. Comfortable reading nooks and fireplace for quiet contemplation.", features: ["Rare Books", "Fireplace", "Reading Nooks", "Quiet Atmosphere"], icon: "📚", image: "photo-1521587760476-6c12a4b040da" },
        { name: "Piano Bar", description: "Intimate bar featuring nightly live piano performances. Classic cocktails and vintage spirits in an elegant setting.", features: ["Live Music", "Classic Cocktails", "Vintage Spirits", "Evening Entertainment"], icon: "🎹", image: "photo-1470337458703-46ad1756a187" },
        { name: "Tea Room", description: "Traditional afternoon tea service in our Victorian conservatory. Fine china, fresh scones, and garden views.", features: ["Afternoon Tea", "Fine China", "Fresh Pastries", "Garden Views"], icon: "☕", image: "photo-1495474472287-4d71bcdd2085" },
        { name: "Concierge Services", description: "White-glove service from our experienced concierge team. Theater tickets, restaurant reservations, and personalized tours.", features: ["Theater Tickets", "Restaurant Bookings", "City Tours", "Personal Shopping"], icon: "🎩", image: "photo-1556742049-0cfed4f6a45d" },
        { name: "Historic Tours", description: "Guided tours of our 1892 mansion showcasing original architecture, period furnishings, and fascinating history.", features: ["Mansion Tours", "Architecture", "History", "Period Details"], icon: "🏛️", image: "photo-1551882547-ff40c63fe5fa" },
        { name: "Business Services", description: "Elegant meeting rooms and business center with modern technology in historic surroundings.", features: ["Meeting Rooms", "Business Center", "High-Speed WiFi", "Printing Services"], icon: "💼", image: "photo-1497366216548-37526070297c" }
    ];

    return (
        <div className="min-h-screen pt-20 bg-amber-50">
            <section className="relative h-96 bg-red-950">
                <Image src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80" alt="Amenities" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Historic Amenities</h1>
                        <p className="text-2xl">Victorian charm with modern conveniences</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                        {amenities.map((amenity, index) => (
                            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-xl border-2 border-amber-200 hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${amenity.image}?w=600&q=80`} alt={amenity.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-amber-500 text-red-950 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                                        {amenity.icon}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{amenity.name}</h3>
                                    <p className="text-gray-600 mb-4">{amenity.description}</p>
                                    <ul className="space-y-2">
                                        {amenity.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-gray-700">
                                                <span className="text-amber-600 mr-2">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-red-950 text-white p-12 rounded-lg text-center">
                        <h2 className="text-4xl font-bold mb-4">Experience Historic Luxury</h2>
                        <p className="text-xl mb-8">Book your stay at The Heritage Manor</p>
                        <Link href="/contact" className="inline-block bg-amber-500 text-red-950 px-10 py-4 text-lg font-bold rounded hover:bg-amber-400 transition">BOOK NOW</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
