import Image from "next/image";
import Link from "next/link";

export default function Services() {
    const services = [
        { name: "Well-Child Checkups", description: "Regular health assessments, growth monitoring, and developmental screenings to ensure your child is thriving.", icon: "👶", image: "photo-1631217868264-e5b90bb7e133" },
        { name: "Immunizations", description: "Complete vaccination schedule following CDC guidelines to protect your child from preventable diseases.", icon: "💉", image: "photo-1632053002928-9e9c7e4e4e4e" },
        { name: "Sick Child Care", description: "Same-day appointments for illnesses, infections, and minor injuries with compassionate treatment.", icon: "🤒", image: "photo-1584820927498-cfe5211fd8bf" },
        { name: "School & Sports Physicals", description: "Comprehensive physical examinations required for school enrollment and sports participation.", icon: "🩺", image: "photo-1576091160399-112ba8d25d1d" },
        { name: "Behavioral Health", description: "Support for ADHD, anxiety, behavioral concerns, and developmental challenges.", icon: "🧠", image: "photo-1551076805-e1869033e561" },
        { name: "Newborn Care", description: "Specialized care for newborns including feeding support, jaundice treatment, and parent education.", icon: "🍼", image: "photo-1515488042361-ee00e0ddd4e4" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-purple-600 to-orange-500">
                <Image src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80" alt="Services" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Pediatric Services</h1>
                        <p className="text-2xl">Comprehensive care for growing kids</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-gradient-to-br from-purple-50 to-orange-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${service.image}?w=800&q=80`} alt={service.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-600 to-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg">
                                        {service.icon}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.name}</h3>
                                    <p className="text-gray-600">{service.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center bg-gradient-to-r from-purple-600 to-orange-500 text-white p-12 rounded-3xl">
                        <h2 className="text-4xl font-bold mb-4">Schedule Your Child's Visit</h2>
                        <p className="text-xl mb-8">We make healthcare fun and stress-free!</p>
                        <Link href="/contact" className="inline-block bg-white text-purple-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-yellow-100 transition">BOOK APPOINTMENT</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
