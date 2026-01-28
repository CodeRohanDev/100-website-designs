import Image from "next/image";
import Link from "next/link";

export default function Properties() {
    const properties = [
        {
            img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
            title: "Manhattan Office Tower",
            location: "New York, NY",
            price: "$45,000,000",
            type: "Office",
            sqft: "250,000",
            cap: "6.2%",
            occupancy: "95%",
            tenants: "12 Corporate Tenants"
        },
        {
            img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
            title: "Silicon Valley Tech Campus",
            location: "San Francisco, CA",
            price: "$62,000,000",
            type: "Office",
            sqft: "380,000",
            cap: "5.8%",
            occupancy: "100%",
            tenants: "Fortune 500 Tech"
        },
        {
            img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
            title: "Premium Retail Complex",
            location: "Los Angeles, CA",
            price: "$28,000,000",
            type: "Retail",
            sqft: "180,000",
            cap: "7.1%",
            occupancy: "92%",
            tenants: "25 Retail Stores"
        },
        {
            img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
            title: "Luxury Apartment Tower",
            location: "Chicago, IL",
            price: "$38,000,000",
            type: "Multifamily",
            sqft: "220,000",
            cap: "6.5%",
            occupancy: "98%",
            tenants: "180 Units"
        },
        {
            img: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
            title: "Distribution Center",
            location: "Dallas, TX",
            price: "$32,000,000",
            type: "Industrial",
            sqft: "450,000",
            cap: "7.8%",
            occupancy: "100%",
            tenants: "E-commerce Giant"
        },
        {
            img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
            title: "Financial District Tower",
            location: "Boston, MA",
            price: "$52,000,000",
            type: "Office",
            sqft: "310,000",
            cap: "6.0%",
            occupancy: "96%",
            tenants: "Financial Services"
        },
        {
            img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
            title: "Mixed-Use Development",
            location: "Seattle, WA",
            price: "$48,000,000",
            type: "Mixed-Use",
            sqft: "280,000",
            cap: "6.8%",
            occupancy: "94%",
            tenants: "Retail + Office"
        },
        {
            img: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
            title: "Logistics Hub",
            location: "Atlanta, GA",
            price: "$29,000,000",
            type: "Industrial",
            sqft: "520,000",
            cap: "8.2%",
            occupancy: "100%",
            tenants: "3PL Provider"
        },
        {
            img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
            title: "Urban Residential Complex",
            location: "Denver, CO",
            price: "$34,000,000",
            type: "Multifamily",
            sqft: "195,000",
            cap: "6.9%",
            occupancy: "97%",
            tenants: "165 Units"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center bg-gray-900">
                <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80" alt="Properties" fill className="object-cover opacity-30" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold text-white mb-4">Investment <span className="text-emerald-500">Properties</span></h1>
                    <p className="text-xl text-gray-300">Premium commercial real estate opportunities</p>
                </div>
            </section>

            {/* Filters */}
            <section className="py-12 bg-white border-b-2 border-emerald-500">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap gap-4 justify-center">
                        <button className="px-6 py-3 bg-emerald-500 text-gray-900 font-bold rounded-lg hover:bg-emerald-600 transition">All Properties</button>
                        <button className="px-6 py-3 bg-gray-900 text-emerald-500 font-bold rounded-lg hover:bg-gray-800 transition border-2 border-emerald-500">Office</button>
                        <button className="px-6 py-3 bg-gray-900 text-emerald-500 font-bold rounded-lg hover:bg-gray-800 transition border-2 border-emerald-500">Retail</button>
                        <button className="px-6 py-3 bg-gray-900 text-emerald-500 font-bold rounded-lg hover:bg-gray-800 transition border-2 border-emerald-500">Industrial</button>
                        <button className="px-6 py-3 bg-gray-900 text-emerald-500 font-bold rounded-lg hover:bg-gray-800 transition border-2 border-emerald-500">Multifamily</button>
                    </div>
                </div>
            </section>

            {/* Properties Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {properties.map((prop, i) => (
                            <div key={i} className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition border-2 border-gray-200 hover:border-emerald-500">
                                <div className="relative h-64">
                                    <Image src={prop.img} alt={prop.title} fill className="object-cover" />
                                    <div className="absolute top-4 right-4 bg-emerald-500 text-gray-900 px-4 py-2 rounded-lg font-bold">
                                        {prop.type}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{prop.title}</h3>
                                    <p className="text-gray-600 mb-4">📍 {prop.location}</p>
                                    <div className="text-3xl font-bold text-emerald-600 mb-4">{prop.price}</div>

                                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                                        <div className="bg-gray-50 p-3 rounded">
                                            <div className="text-gray-600">Square Feet</div>
                                            <div className="font-bold text-gray-900">{prop.sqft} SF</div>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded">
                                            <div className="text-gray-600">Cap Rate</div>
                                            <div className="font-bold text-emerald-600">{prop.cap}</div>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded">
                                            <div className="text-gray-600">Occupancy</div>
                                            <div className="font-bold text-gray-900">{prop.occupancy}</div>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded">
                                            <div className="text-gray-600">Tenants</div>
                                            <div className="font-bold text-gray-900">{prop.tenants}</div>
                                        </div>
                                    </div>

                                    <Link href="/contact" className="block w-full bg-gray-900 text-emerald-500 text-center py-3 rounded-lg font-bold hover:bg-gray-800 transition border-2 border-emerald-500">
                                        REQUEST INFO
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gray-900">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold text-emerald-500 mb-6">Looking for Something Specific?</h2>
                    <p className="text-xl text-gray-400 mb-8">Our investment team can help you find the perfect commercial property</p>
                    <Link href="/contact" className="inline-block bg-emerald-500 text-gray-900 px-10 py-4 font-bold hover:bg-emerald-600 transition">
                        SCHEDULE CONSULTATION
                    </Link>
                </div>
            </section>
        </div>
    );
}
