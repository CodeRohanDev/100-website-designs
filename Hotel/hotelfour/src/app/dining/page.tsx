import Image from "next/image";
import Link from "next/link";

export default function Dining() {
    const venues = [
        {
            name: "Saguaro Restaurant",
            type: "Farm-to-Table Fine Dining",
            cuisine: "Southwestern Fusion",
            hours: "Dinner: 5:00 PM - 10:00 PM",
            description: "Organic, locally-sourced ingredients transformed into innovative Southwestern cuisine. Floor-to-ceiling windows showcase stunning desert sunsets.",
            specialties: ["Arizona Grass-Fed Beef", "Desert Botanicals", "Local Produce", "Organic Wines"],
            image: "photo-1559339352-11d035aa65de"
        },
        {
            name: "Wellness Café",
            type: "Healthy Casual Dining",
            cuisine: "Nutritious & Delicious",
            hours: "Daily: 7:00 AM - 8:00 PM",
            description: "Nourishing meals designed by our wellness nutritionists. Smoothie bar, fresh juices, and plant-based options.",
            specialties: ["Superfood Bowls", "Cold-Pressed Juices", "Vegan Options", "Detox Menus"],
            image: "photo-1495474472287-4d71bcdd2085"
        },
        {
            name: "Desert Sunset Lounge",
            type: "Cocktails & Small Plates",
            cuisine: "Craft Cocktails",
            hours: "Daily: 4:00 PM - Midnight",
            description: "Handcrafted cocktails featuring desert botanicals and agave spirits. Watch the sunset over the mountains.",
            specialties: ["Prickly Pear Margaritas", "Mezcal Selection", "Tapas", "Desert Views"],
            image: "photo-1470337458703-46ad1756a187"
        }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-orange-900">
                <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="Dining" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Wellness Dining</h1>
                        <p className="text-2xl">Nourish your body and soul</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {venues.map((venue, index) => (
                            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-xl">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="relative h-96">
                                        <Image src={`https://images.unsplash.com/${venue.image}?w=800&q=80`} alt={venue.name} fill className="object-cover" />
                                    </div>
                                    <div className="p-10">
                                        <div className="inline-block bg-amber-500 text-white px-4 py-1 rounded-full text-sm font-bold mb-4">
                                            {venue.type}
                                        </div>
                                        <h2 className="text-4xl font-bold mb-3 text-gray-900">{venue.name}</h2>
                                        <p className="text-xl text-orange-700 font-semibold mb-4">{venue.cuisine}</p>
                                        <p className="text-gray-600 mb-6 leading-relaxed">{venue.description}</p>

                                        <div className="mb-6">
                                            <h3 className="font-bold text-lg mb-3 text-gray-900">Specialties</h3>
                                            <div className="grid grid-cols-2 gap-2">
                                                {venue.specialties.map((item, i) => (
                                                    <div key={i} className="flex items-center text-gray-700">
                                                        <span className="text-amber-500 mr-2">•</span>
                                                        {item}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="bg-amber-50 p-4 rounded-lg">
                                            <p className="text-gray-700"><strong className="text-orange-700">Hours:</strong> {venue.hours}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center bg-gradient-to-r from-orange-700 to-amber-600 text-white p-12 rounded-xl">
                        <h2 className="text-4xl font-bold mb-4">Reserve Your Table</h2>
                        <p className="text-xl mb-8">Experience wellness-focused dining</p>
                        <Link href="/contact" className="inline-block bg-white text-orange-700 px-10 py-4 text-lg font-bold rounded-full hover:shadow-2xl transition">
                            MAKE RESERVATION
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
