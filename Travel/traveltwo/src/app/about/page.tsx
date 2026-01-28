import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-orange-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">About Nomad Trails 🎒</h1>
                        <p className="text-2xl text-gray-600">Making travel accessible for everyone</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Story</h2>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                Started by backpackers, for backpackers. We know what it's like to travel on a budget and still want amazing experiences.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Since 2015, we've helped over 50,000 young travelers explore the world without breaking the bank. Join the community! 🌍
                            </p>
                        </div>
                        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80" alt="About" fill className="object-cover" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { number: "50K+", label: "Travelers" },
                            { number: "100+", label: "Destinations" },
                            { number: "4.8", label: "Avg Rating" },
                            { number: "$999", label: "Avg Price" }
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg">
                                <div className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent mb-2">{stat.number}</div>
                                <div className="text-gray-600 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
