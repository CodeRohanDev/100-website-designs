import Link from "next/link";
import Image from "next/image";

export default function Dining() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 flex items-center bg-gradient-to-r from-cyan-600 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl font-bold mb-4">Dining</h1>
                    <p className="text-2xl">Fresh flavors of the tropics</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 space-y-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative h-96 rounded-2xl overflow-hidden">
                            <Image src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80" alt="Restaurant" fill className="object-cover" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold mb-4 text-gray-900">Coral Reef Restaurant</h2>
                            <p className="text-xl text-cyan-600 mb-4">Oceanfront Dining</p>
                            <p className="text-gray-700 mb-6 leading-relaxed">Fresh seafood and tropical cuisine with stunning ocean views. Our chefs create dishes using locally sourced ingredients.</p>
                            <p className="text-gray-700 mb-4"><span className="font-bold">Hours:</span> 7:00 AM - 11:00 PM</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative h-96 rounded-2xl overflow-hidden lg:order-2">
                            <Image src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80" alt="Bar" fill className="object-cover" />
                        </div>
                        <div className="lg:order-1">
                            <h2 className="text-4xl font-bold mb-4 text-gray-900">Sunset Beach Bar</h2>
                            <p className="text-xl text-orange-500 mb-4">Poolside Bar</p>
                            <p className="text-gray-700 mb-6 leading-relaxed">Tropical cocktails and light bites by the pool. Watch the sunset while sipping your favorite drink.</p>
                            <p className="text-gray-700 mb-4"><span className="font-bold">Hours:</span> 11:00 AM - Midnight</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
