import Image from "next/image";
import Link from "next/link";

export default function Properties() {
    const properties = [
        {
            img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
            title: "Skyline Tower",
            location: "Downtown Core",
            priceFrom: "$850,000",
            beds: "2-3 Beds",
            baths: "2-3 Baths",
            sqft: "1,200-1,800 SF",
            available: "12 Units",
            features: ["Rooftop Pool", "Gym", "Concierge"]
        },
        {
            img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
            title: "The Metropolitan",
            location: "Financial District",
            priceFrom: "$1,200,000",
            beds: "3-4 Beds",
            baths: "3-4 Baths",
            sqft: "2,000-2,800 SF",
            available: "8 Units",
            features: ["Valet Parking", "Wine Cellar", "Theater"]
        },
        {
            img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
            title: "Urban Oasis",
            location: "Arts District",
            priceFrom: "$650,000",
            beds: "1-2 Beds",
            baths: "1-2 Baths",
            sqft: "900-1,400 SF",
            available: "15 Units",
            features: ["Sky Garden", "Co-working", "Pet Spa"]
        },
        {
            img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
            title: "Waterfront Residences",
            location: "Waterfront",
            priceFrom: "$1,500,000",
            beds: "3-5 Beds",
            baths: "3-5 Baths",
            sqft: "2,500-4,000 SF",
            available: "6 Units",
            features: ["Marina Access", "Private Terrace", "Smart Home"]
        },
        {
            img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
            title: "Tech Hub Lofts",
            location: "Tech Hub",
            priceFrom: "$750,000",
            beds: "1-3 Beds",
            baths: "1-2 Baths",
            sqft: "1,000-1,600 SF",
            available: "20 Units",
            features: ["High-Speed Internet", "Game Room", "Bike Storage"]
        },
        {
            img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
            title: "Historic Quarter Condos",
            location: "Historic Quarter",
            priceFrom: "$900,000",
            beds: "2-3 Beds",
            baths: "2-3 Baths",
            sqft: "1,400-2,000 SF",
            available: "10 Units",
            features: ["Original Details", "Courtyard", "Concierge"]
        },
        {
            img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
            title: "The Pinnacle",
            location: "Downtown Core",
            priceFrom: "$2,000,000",
            beds: "4-5 Beds",
            baths: "4-5 Baths",
            sqft: "3,500-5,000 SF",
            available: "4 Penthouses",
            features: ["Private Elevator", "360° Views", "Butler Service"]
        },
        {
            img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
            title: "Green Living Apartments",
            location: "Arts District",
            priceFrom: "$550,000",
            beds: "1-2 Beds",
            baths: "1 Bath",
            sqft: "700-1,100 SF",
            available: "25 Units",
            features: ["LEED Certified", "Rooftop Garden", "EV Charging"]
        },
        {
            img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
            title: "Executive Suites",
            location: "Financial District",
            priceFrom: "$1,100,000",
            beds: "2-4 Beds",
            baths: "2-3 Baths",
            sqft: "1,800-2,600 SF",
            available: "9 Units",
            features: ["Business Center", "Spa", "Wine Storage"]
        }
    ];

    return (
        <div className="min-h-screen bg-white pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80" alt="Properties" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-violet-950/90 to-violet-950/50"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">Our <span className="text-cyan-400">Properties</span></h1>
                    <p className="text-xl text-gray-200">Find your perfect urban home</p>
                </div>
            </section>

            {/* Filters */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap gap-4 justify-center">
                        <button className="px-6 py-3 bg-cyan-400 text-violet-950 font-bold rounded-lg hover:bg-cyan-300 transition">All Properties</button>
                        <button className="px-6 py-3 bg-white text-violet-950 font-bold rounded-lg hover:bg-gray-100 transition border-2 border-violet-950">Downtown</button>
                        <button className="px-6 py-3 bg-white text-violet-950 font-bold rounded-lg hover:bg-gray-100 transition border-2 border-violet-950">Waterfront</button>
                        <button className="px-6 py-3 bg-white text-violet-950 font-bold rounded-lg hover:bg-gray-100 transition border-2 border-violet-950">Arts District</button>
                        <button className="px-6 py-3 bg-white text-violet-950 font-bold rounded-lg hover:bg-gray-100 transition border-2 border-violet-950">Financial</button>
                    </div>
                </div>
            </section>

            {/* Properties Grid */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {properties.map((prop, i) => (
                            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition group border-2 border-gray-100 hover:border-cyan-400">
                                <div className="relative h-64 overflow-hidden">
                                    <Image src={prop.img} alt={prop.title} fill className="object-cover group-hover:scale-110 transition duration-700" />
                                    <div className="absolute top-4 right-4 bg-cyan-400 text-violet-950 px-4 py-2 rounded-lg font-bold">
                                        {prop.available}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-2 text-violet-950">{prop.title}</h3>
                                    <p className="text-cyan-600 mb-4">📍 {prop.location}</p>
                                    <div className="text-3xl font-bold text-violet-950 mb-4">From {prop.priceFrom}</div>

                                    <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
                                        <div className="bg-gray-50 p-3 rounded-lg text-center">
                                            <div className="text-gray-600">Beds</div>
                                            <div className="font-bold text-violet-950">{prop.beds}</div>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded-lg text-center">
                                            <div className="text-gray-600">Baths</div>
                                            <div className="font-bold text-violet-950">{prop.baths}</div>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded-lg text-center">
                                            <div className="text-gray-600">Size</div>
                                            <div className="font-bold text-violet-950">{prop.sqft}</div>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <div className="text-sm text-gray-600 mb-2">Features:</div>
                                        <div className="flex flex-wrap gap-2">
                                            {prop.features.map((feature, j) => (
                                                <span key={j} className="text-xs bg-violet-100 text-violet-950 px-3 py-1 rounded-full">
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <Link href="/contact" className="block w-full bg-violet-950 text-cyan-400 text-center py-3 rounded-lg font-bold hover:bg-violet-900 transition">
                                        SCHEDULE TOUR
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-violet-950">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold text-cyan-400 mb-6">Can't Find What You're Looking For?</h2>
                    <p className="text-xl text-gray-300 mb-8">Our team can help you find the perfect urban home</p>
                    <Link href="/contact" className="inline-block bg-cyan-400 text-violet-950 px-10 py-4 font-bold hover:bg-cyan-300 transition text-lg">
                        CONTACT US
                    </Link>
                </div>
            </section>
        </div>
    );
}
