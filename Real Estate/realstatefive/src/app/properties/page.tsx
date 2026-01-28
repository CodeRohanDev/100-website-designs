import Image from "next/image";
import Link from "next/link";

export default function Properties() {
    const properties = [
        {
            img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
            title: "Sunset Villa",
            location: "Malibu Beach, CA",
            price: "$850/night",
            beds: "4 Beds",
            baths: "3 Baths",
            guests: "8 Guests",
            features: ["Private Pool", "Beach Access", "Ocean View"]
        },
        {
            img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
            title: "Ocean Breeze",
            location: "Miami Beach, FL",
            price: "$650/night",
            beds: "3 Beds",
            baths: "2 Baths",
            guests: "6 Guests",
            features: ["Rooftop Deck", "Hot Tub", "WiFi"]
        },
        {
            img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
            title: "Paradise Cove",
            location: "Maui, Hawaii",
            price: "$1,200/night",
            beds: "5 Beds",
            baths: "4 Baths",
            guests: "10 Guests",
            features: ["Infinity Pool", "Private Beach", "Chef Kitchen"]
        },
        {
            img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
            title: "Coastal Haven",
            location: "San Diego, CA",
            price: "$750/night",
            beds: "4 Beds",
            baths: "3 Baths",
            guests: "8 Guests",
            features: ["Fire Pit", "BBQ Area", "Surfboards"]
        },
        {
            img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
            title: "Tropical Paradise",
            location: "Key West, FL",
            price: "$900/night",
            beds: "3 Beds",
            baths: "3 Baths",
            guests: "6 Guests",
            features: ["Dock Access", "Kayaks", "Sunset Views"]
        },
        {
            img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
            title: "Beachfront Bliss",
            location: "Outer Banks, NC",
            price: "$700/night",
            beds: "5 Beds",
            baths: "4 Baths",
            guests: "10 Guests",
            features: ["Game Room", "Multiple Decks", "Beach Gear"]
        },
        {
            img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
            title: "Seaside Sanctuary",
            location: "Laguna Beach, CA",
            price: "$950/night",
            beds: "4 Beds",
            baths: "3 Baths",
            guests: "8 Guests",
            features: ["Spa", "Wine Cellar", "Art Studio"]
        },
        {
            img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
            title: "Island Escape",
            location: "Kauai, Hawaii",
            price: "$1,100/night",
            beds: "4 Beds",
            baths: "4 Baths",
            guests: "8 Guests",
            features: ["Waterfall View", "Outdoor Shower", "Hammocks"]
        },
        {
            img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
            title: "Wave Rider",
            location: "Huntington Beach, CA",
            price: "$600/night",
            beds: "3 Beds",
            baths: "2 Baths",
            guests: "6 Guests",
            features: ["Surf Gear", "Beach Cruisers", "Fire Pit"]
        }
    ];

    return (
        <div className="min-h-screen bg-white pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80" alt="Properties" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-teal-600/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">Beach <span className="text-coral-400">Properties</span></h1>
                    <p className="text-xl text-white">Find your perfect coastal retreat</p>
                </div>
            </section>

            {/* Filters */}
            <section className="py-12 bg-gradient-to-b from-teal-50 to-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap gap-4 justify-center">
                        <button className="px-6 py-3 bg-coral-500 text-white font-bold rounded-full hover:bg-coral-600 transition shadow-lg">All Properties</button>
                        <button className="px-6 py-3 bg-white text-teal-600 font-bold rounded-full hover:bg-teal-50 transition border-2 border-teal-600">California</button>
                        <button className="px-6 py-3 bg-white text-teal-600 font-bold rounded-full hover:bg-teal-50 transition border-2 border-teal-600">Florida</button>
                        <button className="px-6 py-3 bg-white text-teal-600 font-bold rounded-full hover:bg-teal-50 transition border-2 border-teal-600">Hawaii</button>
                        <button className="px-6 py-3 bg-white text-teal-600 font-bold rounded-full hover:bg-teal-50 transition border-2 border-teal-600">Caribbean</button>
                    </div>
                </div>
            </section>

            {/* Properties Grid */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {properties.map((prop, i) => (
                            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition group">
                                <div className="relative h-64 overflow-hidden">
                                    <Image src={prop.img} alt={prop.title} fill className="object-cover group-hover:scale-110 transition duration-700" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-2 text-teal-800">{prop.title}</h3>
                                    <p className="text-coral-500 mb-4">🏖️ {prop.location}</p>
                                    <div className="text-3xl font-bold text-teal-600 mb-4">{prop.price}</div>

                                    <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
                                        <div className="bg-teal-50 p-3 rounded-lg text-center">
                                            <div className="text-gray-600">Beds</div>
                                            <div className="font-bold text-teal-800">{prop.beds}</div>
                                        </div>
                                        <div className="bg-teal-50 p-3 rounded-lg text-center">
                                            <div className="text-gray-600">Baths</div>
                                            <div className="font-bold text-teal-800">{prop.baths}</div>
                                        </div>
                                        <div className="bg-teal-50 p-3 rounded-lg text-center">
                                            <div className="text-gray-600">Guests</div>
                                            <div className="font-bold text-teal-800">{prop.guests}</div>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <div className="text-sm text-gray-600 mb-2">Features:</div>
                                        <div className="flex flex-wrap gap-2">
                                            {prop.features.map((feature, j) => (
                                                <span key={j} className="text-xs bg-coral-100 text-coral-700 px-3 py-1 rounded-full">
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <Link href="/contact" className="block w-full bg-coral-500 text-white text-center py-3 rounded-full font-bold hover:bg-coral-600 transition">
                                        BOOK NOW
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-teal-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold text-white mb-6">Need Help Choosing?</h2>
                    <p className="text-xl text-teal-100 mb-8">Our vacation specialists can help you find the perfect property</p>
                    <Link href="/contact" className="inline-block bg-coral-500 text-white px-10 py-4 rounded-full font-bold hover:bg-coral-600 transition text-lg shadow-lg">
                        CONTACT US
                    </Link>
                </div>
            </section>
        </div>
    );
}
