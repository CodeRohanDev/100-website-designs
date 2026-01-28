import Image from "next/image";
import Link from "next/link";

export default function Dining() {
    const venues = [
        { name: "Altitude Restaurant", type: "Fine Dining", cuisine: "Contemporary American", hours: "Dinner: 5:00 PM - 11:00 PM", description: "Michelin-starred dining on the 50th floor with panoramic city views and innovative cuisine.", specialties: ["Dry-Aged Steaks", "Fresh Seafood", "Seasonal Tasting Menu", "Wine Pairing"], image: "photo-1414235077428-338989a2e8c0" },
        { name: "Sky Lounge", type: "Rooftop Bar", cuisine: "Craft Cocktails", hours: "Daily: 4:00 PM - 2:00 AM", description: "360° views from our signature rooftop bar. Craft cocktails and small plates with stunning sunset views.", specialties: ["Signature Cocktails", "Champagne Selection", "Tapas", "Live DJ"], image: "photo-1470337458703-46ad1756a187" },
        { name: "Urban Café", type: "All-Day Dining", cuisine: "International", hours: "Daily: 6:00 AM - 11:00 PM", description: "Contemporary café serving breakfast, lunch, and dinner with grab-and-go options for busy travelers.", specialties: ["Power Breakfast", "Artisan Coffee", "Fresh Salads", "Quick Bites"], image: "photo-1495474472287-4d71bcdd2085" }
    ];

    return (
        <div className="min-h-screen pt-20 bg-gray-950">
            <section className="relative h-96 bg-gray-900">
                <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="Dining" fill className="object-cover opacity-30" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Urban Dining</h1>
                        <p className="text-2xl">Culinary excellence with skyline views</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-950">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {venues.map((venue, index) => (
                            <div key={index} className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="relative h-96">
                                        <Image src={`https://images.unsplash.com/${venue.image}?w=800&q=80`} alt={venue.name} fill className="object-cover" />
                                    </div>
                                    <div className="p-10">
                                        <div className="inline-block bg-blue-500 text-white px-4 py-1 rounded text-sm font-bold mb-4">{venue.type}</div>
                                        <h2 className="text-4xl font-bold mb-3 text-white">{venue.name}</h2>
                                        <p className="text-xl text-blue-400 font-semibold mb-4">{venue.cuisine}</p>
                                        <p className="text-gray-300 mb-6 leading-relaxed">{venue.description}</p>
                                        <div className="mb-6">
                                            <h3 className="font-bold text-lg mb-3 text-white">Specialties</h3>
                                            <div className="grid grid-cols-2 gap-2">
                                                {venue.specialties.map((item, i) => (
                                                    <div key={i} className="flex items-center text-gray-300">
                                                        <span className="text-blue-400 mr-2">•</span>
                                                        {item}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-gray-800 p-4 rounded">
                                            <p className="text-gray-300"><strong className="text-blue-400">Hours:</strong> {venue.hours}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center bg-blue-600 text-white p-12 rounded-lg">
                        <h2 className="text-4xl font-bold mb-4">Reserve Your Table</h2>
                        <p className="text-xl mb-8">Experience elevated dining</p>
                        <Link href="/contact" className="inline-block bg-white text-blue-600 px-10 py-4 text-lg font-bold rounded hover:bg-gray-100 transition">MAKE RESERVATION</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
