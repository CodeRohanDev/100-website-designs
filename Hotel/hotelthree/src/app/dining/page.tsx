import Image from "next/image";
import Link from "next/link";

export default function Dining() {
    const venues = [
        {
            name: "The Summit Restaurant",
            type: "Fine Dining",
            cuisine: "Contemporary American",
            hours: "Dinner: 5:00 PM - 10:00 PM",
            description: "Farm-to-table cuisine featuring locally-sourced ingredients and panoramic mountain views. Our chef creates seasonal menus inspired by Colorado's natural bounty.",
            specialties: ["Colorado Lamb", "Wild Game", "Fresh Trout", "Seasonal Vegetables"],
            image: "photo-1559339352-11d035aa65de"
        },
        {
            name: "Fireside Lounge",
            type: "Casual Dining & Bar",
            cuisine: "Comfort Food & Craft Cocktails",
            hours: "Daily: 11:00 AM - Midnight",
            description: "Cozy lodge atmosphere with stone fireplaces, craft cocktails, and hearty mountain fare. Perfect for après-ski relaxation.",
            specialties: ["Craft Beers", "Whiskey Selection", "Artisan Pizzas", "Charcuterie Boards"],
            image: "photo-1470337458703-46ad1756a187"
        },
        {
            name: "Alpine Café",
            type: "Breakfast & Lunch",
            cuisine: "Casual American",
            hours: "Daily: 6:30 AM - 3:00 PM",
            description: "Start your day with hearty breakfasts and grab-and-go options for the slopes. Fresh pastries, gourmet coffee, and mountain views.",
            specialties: ["Mountain Breakfast", "Fresh Pastries", "Espresso Bar", "Grab & Go"],
            image: "photo-1495474472287-4d71bcdd2085"
        }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-emerald-900">
                <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="Dining" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Mountain Dining</h1>
                        <p className="text-2xl">Farm-to-table cuisine with breathtaking views</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {venues.map((venue, index) => (
                            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-xl">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="relative h-96">
                                        <Image src={`https://images.unsplash.com/${venue.image}?w=800&q=80`} alt={venue.name} fill className="object-cover" />
                                    </div>
                                    <div className="p-10">
                                        <div className="inline-block bg-amber-600 text-white px-4 py-1 rounded text-sm font-bold mb-4">
                                            {venue.type}
                                        </div>
                                        <h2 className="text-4xl font-bold mb-3 text-gray-900">{venue.name}</h2>
                                        <p className="text-xl text-emerald-700 font-semibold mb-4">{venue.cuisine}</p>
                                        <p className="text-gray-600 mb-6 leading-relaxed">{venue.description}</p>

                                        <div className="mb-6">
                                            <h3 className="font-bold text-lg mb-3 text-gray-900">Specialties</h3>
                                            <div className="grid grid-cols-2 gap-2">
                                                {venue.specialties.map((item, i) => (
                                                    <div key={i} className="flex items-center text-gray-700">
                                                        <span className="text-amber-600 mr-2">•</span>
                                                        {item}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="bg-stone-50 p-4 rounded">
                                            <p className="text-gray-700"><strong className="text-emerald-700">Hours:</strong> {venue.hours}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center bg-emerald-900 text-white p-12 rounded-lg">
                        <h2 className="text-4xl font-bold mb-4">Reserve Your Table</h2>
                        <p className="text-xl mb-8">Experience mountain dining at its finest</p>
                        <Link href="/contact" className="inline-block bg-amber-600 text-white px-10 py-4 text-lg font-bold rounded hover:bg-amber-700 transition">
                            MAKE RESERVATION
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
