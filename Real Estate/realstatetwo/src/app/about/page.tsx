import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">About HomeStart</h1>
                        <p className="text-2xl text-gray-600">Making homeownership accessible since 2015</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                HomeStart was founded to help first-time buyers navigate the home buying process. We believe everyone deserves a chance at homeownership.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Our team specializes in affordable housing programs and first-time buyer assistance. We're here to help you every step of the way! 🏡
                            </p>
                        </div>
                        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" alt="Happy Family" fill className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
