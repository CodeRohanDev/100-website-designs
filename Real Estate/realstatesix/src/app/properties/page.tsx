import Image from "next/image";
import Link from "next/link";

export default function Properties() {
    const properties = [
        {
            img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
            title: "Sunset Ridge Ranch",
            location: "Montana",
            price: "$4,200,000",
            acres: "850 Acres",
            type: "Cattle Ranch",
            features: ["Main House 4BR", "2 Barns", "Creek & Pond"]
        },
        {
            img: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80",
            title: "Heritage Horse Farm",
            location: "Kentucky",
            price: "$2,800,000",
            acres: "420 Acres",
            type: "Horse Farm",
            features: ["Stables 20 Stalls", "Indoor Arena", "Pastures"]
        },
        {
            img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
            title: "Mountain View Estate",
            location: "Colorado",
            price: "$5,500,000",
            acres: "1,200 Acres",
            type: "Hunting Ranch",
            features: ["Lodge 6BR", "Wildlife", "Timber"]
        },
        {
            img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
            title: "Lone Star Ranch",
            location: "Texas",
            price: "$3,900,000",
            acres: "950 Acres",
            type: "Cattle Ranch",
            features: ["Ranch House 5BR", "3 Barns", "Water Rights"]
        },
        {
            img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
            title: "Prairie Farmland",
            location: "Kansas",
            price: "$1,800,000",
            acres: "640 Acres",
            type: "Crop Farm",
            features: ["Farmhouse 3BR", "Grain Storage", "Irrigated"]
        },
        {
            img: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80",
            title: "Bluegrass Estate",
            location: "Tennessee",
            price: "$2,200,000",
            acres: "380 Acres",
            type: "Horse Farm",
            features: ["Manor 4BR", "Stables", "Rolling Hills"]
        },
        {
            img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
            title: "Wilderness Retreat",
            location: "Wyoming",
            price: "$6,200,000",
            acres: "1,500 Acres",
            type: "Hunting Ranch",
            features: ["Cabin 5BR", "Elk & Deer", "Mountain Views"]
        },
        {
            img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
            title: "Valley View Ranch",
            location: "Montana",
            price: "$3,500,000",
            acres: "720 Acres",
            type: "Cattle Ranch",
            features: ["House 4BR", "Hay Barn", "River Access"]
        },
        {
            img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
            title: "Harvest Fields",
            location: "Iowa",
            price: "$2,100,000",
            acres: "580 Acres",
            type: "Crop Farm",
            features: ["Farmhouse 4BR", "Equipment Shed", "Fertile Soil"]
        }
    ];

    return (
        <div className="min-h-screen bg-stone-50 pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80" alt="Properties" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-950/80 to-amber-900/40"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">Available <span className="text-amber-400">Properties</span></h1>
                    <p className="text-xl text-amber-100">Ranches, farms, and rural land for sale</p>
                </div>
            </section>

            {/* Filters */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap gap-4 justify-center">
                        <button className="px-6 py-3 bg-amber-600 text-white font-bold hover:bg-amber-700 transition">All Properties</button>
                        <button className="px-6 py-3 bg-stone-200 text-amber-900 font-bold hover:bg-stone-300 transition">Cattle Ranches</button>
                        <button className="px-6 py-3 bg-stone-200 text-amber-900 font-bold hover:bg-stone-300 transition">Horse Farms</button>
                        <button className="px-6 py-3 bg-stone-200 text-amber-900 font-bold hover:bg-stone-300 transition">Hunting Land</button>
                        <button className="px-6 py-3 bg-stone-200 text-amber-900 font-bold hover:bg-stone-300 transition">Crop Farms</button>
                    </div>
                </div>
            </section>

            {/* Properties Grid */}
            <section className="py-16 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {properties.map((prop, i) => (
                            <div key={i} className="bg-white overflow-hidden shadow-xl hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={prop.img} alt={prop.title} fill className="object-cover" />
                                    <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-2 font-bold">
                                        {prop.type}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-2 text-amber-950">{prop.title}</h3>
                                    <p className="text-amber-700 mb-4">📍 {prop.location}</p>
                                    <div className="text-3xl font-bold text-amber-900 mb-4">{prop.price}</div>

                                    <div className="bg-stone-100 p-4 rounded mb-4">
                                        <div className="text-center">
                                            <div className="text-gray-600 text-sm">Total Acreage</div>
                                            <div className="font-bold text-amber-950 text-xl">{prop.acres}</div>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <div className="text-sm text-gray-600 mb-2">Key Features:</div>
                                        <ul className="space-y-1">
                                            {prop.features.map((feature, j) => (
                                                <li key={j} className="text-sm text-stone-700">
                                                    • {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <Link href="/contact" className="block w-full bg-amber-600 text-white text-center py-3 font-bold hover:bg-amber-700 transition">
                                        REQUEST INFO
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-amber-900">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold text-white mb-6">Looking for Something Specific?</h2>
                    <p className="text-xl text-amber-200 mb-8">Our land specialists can help you find the perfect property</p>
                    <Link href="/contact" className="inline-block bg-amber-600 text-white px-10 py-4 font-bold hover:bg-amber-700 transition text-lg">
                        CONTACT US
                    </Link>
                </div>
            </section>
        </div>
    );
}
