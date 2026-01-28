import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-slate-900">About Prime Properties</h1>
                        <p className="text-2xl text-gray-600">25 years of luxury real estate excellence</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-slate-900">Our Story</h2>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                Since 1999, Prime Properties has been the premier choice for luxury real estate. We specialize in exclusive properties for discerning clients.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Our white-glove service and global network ensure you find the perfect property. 🏛️
                            </p>
                        </div>
                        <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80" alt="Luxury Property" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
