import Image from "next/image";
import Link from "next/link";

export default function Services() {
    const services = [
        { name: "Sports Injury Treatment", description: "Comprehensive care for ACL tears, meniscus injuries, rotator cuff tears, and other sports-related injuries with advanced surgical and non-surgical options.", icon: "⚽", image: "photo-1571019614242-c5c5dee9f50b" },
        { name: "Joint Replacement Surgery", description: "Total hip, knee, and shoulder replacements using the latest minimally invasive techniques for faster recovery.", icon: "🦴", image: "photo-1579154204601-01588f351e67" },
        { name: "Spine Care", description: "Treatment for back pain, herniated discs, spinal stenosis, and other spine conditions with both surgical and conservative approaches.", icon: "🦵", image: "photo-1584820927498-cfe5211fd8bf" },
        { name: "Fracture & Trauma Care", description: "Emergency orthopedic care for broken bones and traumatic injuries with 24/7 availability.", icon: "🤕", image: "photo-1551076805-e1869033e561" },
        { name: "Regenerative Medicine", description: "PRP injections, stem cell therapy, and other cutting-edge treatments to promote natural healing.", icon: "💉", image: "photo-1576091160399-112ba8d25d1d" },
        { name: "Physical Therapy", description: "Comprehensive rehabilitation programs designed to restore function and prevent re-injury.", icon: "🏋️", image: "photo-1571019613454-1cb2f99b2d8b" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-blue-900 to-teal-600">
                <Image src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80" alt="Services" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Orthopedic Services</h1>
                        <p className="text-2xl">Comprehensive musculoskeletal care</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition border-t-4 border-teal-500">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${service.image}?w=800&q=80`} alt={service.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-teal-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg">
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

                    <div className="mt-16 text-center bg-gradient-to-r from-blue-900 to-teal-600 text-white p-12 rounded-lg">
                        <h2 className="text-4xl font-bold mb-4">Need Orthopedic Care?</h2>
                        <p className="text-xl mb-8">Consult with our specialists today</p>
                        <Link href="/contact" className="inline-block bg-white text-blue-900 px-10 py-4 text-lg font-bold rounded hover:bg-gray-100 transition">SCHEDULE APPOINTMENT</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
