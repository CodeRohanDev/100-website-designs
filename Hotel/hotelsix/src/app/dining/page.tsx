import Image from "next/image";
import Link from "next/link";

export default function Dining() {
    const venues = [
        { name: "The Grand Ballroom", type: "Fine Dining", cuisine: "Classic European", hours: "Dinner: 5:30 PM - 10:00 PM", description: "Elegant dining in our restored 1892 ballroom. Classic European cuisine with modern interpretations and an extensive wine cellar.", specialties: ["Beef Wellington", "Dover Sole", "Lobster Thermidor", "Vintage Wines"], image: "photo-1414235077428-338989a2e8c0" },
        { name: "The Library Lounge", type: "Afternoon Tea & Cocktails", cuisine: "Traditional Tea Service", hours: "Daily: 2:00 PM - 11:00 PM", description: "Intimate lounge with floor-to-ceiling bookshelves. Traditional afternoon tea service and classic cocktails in a refined setting.", specialties: ["Afternoon Tea", "Classic Cocktails", "Rare Whiskeys", "Light Fare"], image: "photo-1470337458703-46ad1756a187" },
        { name: "The Conservatory", type: "Breakfast & Brunch", cuisine: "Continental", hours: "Daily: 7:00 AM - 2:00 PM", description: "Sunlit conservatory with garden views. Continental breakfast and weekend brunch featuring seasonal ingredients.", specialties: ["Full English Breakfast", "French Pastries", "Eggs Benedict", "Champagne Brunch"], image: "photo-1495474472287-4d71bcdd2085" }
    ];

    return (
        <div className="min-h-screen pt-20 bg-amber-50">
            <section className="relative h-96 bg-red-950">
                <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="Dining" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Classic Dining</h1>
                        <p className="text-2xl">European elegance and culinary excellence</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {venues.map((venue, index) => (
                            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-xl border-2 border-amber-200">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="relative h-96">
                                        <Image src={`https://images.unsplash.com/${venue.image}?w=800&q=80`} alt={venue.name} fill className="object-cover" />
                                    </div>
                                    <div className="p-10">
                                        <div className="inline-block bg-amber-500 text-red-950 px-4 py-1 rounded text-sm font-bold mb-4">{venue.type}</div>
                                        <h2 className="text-4xl font-bold mb-3 text-gray-900">{venue.name}</h2>
                                        <p className="text-xl text-red-800 font-semibold mb-4">{venue.cuisine}</p>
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
                                        <div className="bg-amber-50 p-4 rounded">
                                            <p className="text-gray-700"><strong className="text-red-800">Hours:</strong> {venue.hours}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center bg-red-950 text-white p-12 rounded-lg">
                        <h2 className="text-4xl font-bold mb-4">Reserve Your Table</h2>
                        <p className="text-xl mb-8">Experience timeless dining</p>
                        <Link href="/contact" className="inline-block bg-amber-500 text-red-950 px-10 py-4 text-lg font-bold rounded hover:bg-amber-400 transition">MAKE RESERVATION</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
