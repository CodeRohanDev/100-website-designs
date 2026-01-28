import Link from "next/link";
import Image from "next/image";

export default function Properties() {
    const properties = [
        { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", title: "Cozy Suburban Home", price: "$285K", beds: "3", baths: "2", sqft: "1,450" },
        { img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", title: "Modern Townhouse", price: "$320K", beds: "3", baths: "2.5", sqft: "1,650" },
        { img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", title: "Charming Bungalow", price: "$265K", beds: "2", baths: "2", sqft: "1,200" },
        { img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", title: "Family Friendly Home", price: "$295K", beds: "4", baths: "2.5", sqft: "1,800" },
        { img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80", title: "Starter Condo", price: "$245K", beds: "2", baths: "2", sqft: "1,100" },
        { img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80", title: "Corner Lot Beauty", price: "$310K", beds: "3", baths: "2", sqft: "1,550" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-orange-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">Available Homes</h1>
                        <p className="text-2xl text-gray-600">Affordable properties for first-time buyers</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {properties.map((prop, i) => (
                            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={prop.img} alt={prop.title} fill className="object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{prop.title}</h3>
                                    <p className="text-3xl font-bold text-teal-600 mb-4">{prop.price}</p>
                                    <div className="grid grid-cols-3 gap-2 text-sm text-gray-600">
                                        <div className="text-center bg-teal-50 py-2 rounded-lg">
                                            <div className="font-bold text-teal-600">{prop.beds}</div>
                                            <div>Beds</div>
                                        </div>
                                        <div className="text-center bg-orange-50 py-2 rounded-lg">
                                            <div className="font-bold text-orange-600">{prop.baths}</div>
                                            <div>Baths</div>
                                        </div>
                                        <div className="text-center bg-teal-50 py-2 rounded-lg">
                                            <div className="font-bold text-teal-600">{prop.sqft}</div>
                                            <div>Sq Ft</div>
                                        </div>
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
