import Image from "next/image";

export default function Properties() {
    const properties = [
        { img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", title: "Manhattan Penthouse", price: "$12.5M", beds: "4", baths: "5" },
        { img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", title: "Beverly Hills Estate", price: "$18.9M", beds: "6", baths: "7" },
        { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", title: "Miami Beach Villa", price: "$9.2M", beds: "5", baths: "6" },
        { img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", title: "Malibu Oceanfront", price: "$22.5M", beds: "7", baths: "8" },
        { img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80", title: "Aspen Mountain Lodge", price: "$15.8M", beds: "5", baths: "6" },
        { img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80", title: "Park Avenue Residence", price: "$11.2M", beds: "4", baths: "5" }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-slate-900">Luxury Properties</h1>
                        <p className="text-2xl text-gray-600">Exclusive estates for discerning buyers</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {properties.map((prop, i) => (
                            <div key={i} className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={prop.img} alt={prop.title} fill className="object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-2 text-slate-900">{prop.title}</h3>
                                    <p className="text-3xl font-bold text-amber-500 mb-4">{prop.price}</p>
                                    <div className="flex gap-4 text-gray-600">
                                        <span>🛏️ {prop.beds} Beds</span>
                                        <span>🚿 {prop.baths} Baths</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
