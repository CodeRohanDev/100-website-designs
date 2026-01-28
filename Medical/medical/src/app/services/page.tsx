import Image from "next/image";
import Link from "next/link";

export default function Services() {
    const services = [
        { name: "Primary Care", description: "Comprehensive health assessments, routine checkups, and preventive care for patients of all ages.", icon: "🩺", image: "photo-1576091160399-112ba8d25d1d" },
        { name: "Pediatric Care", description: "Specialized medical care for infants, children, and adolescents including well-child visits and immunizations.", icon: "👶", image: "photo-1631217868264-e5b90bb7e133" },
        { name: "Chronic Disease Management", description: "Ongoing care and monitoring for conditions like diabetes, hypertension, and heart disease.", icon: "💊", image: "photo-1584820927498-cfe5211fd8bf" },
        { name: "Vaccinations & Immunizations", description: "Complete vaccination services for children and adults including flu shots and travel vaccines.", icon: "💉", image: "photo-1632053002928-9e9c7e4e4e4e" },
        { name: "Laboratory Services", description: "On-site diagnostic testing including blood work, urinalysis, and other laboratory tests.", icon: "🔬", image: "photo-1579154204601-01588f351e67" },
        { name: "Minor Procedures", description: "In-office procedures including wound care, stitches, and minor surgical procedures.", icon: "🩹", image: "photo-1551076805-e1869033e561" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-sky-600">
                <Image src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80" alt="Services" fill className="object-cover opacity-30" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Our Services</h1>
                        <p className="text-2xl">Comprehensive medical care for your family</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-sky-50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${service.image}?w=800&q=80`} alt={service.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-sky-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl">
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

                    <div className="mt-16 text-center bg-sky-600 text-white p-12 rounded-xl">
                        <h2 className="text-4xl font-bold mb-4">Need Medical Care?</h2>
                        <p className="text-xl mb-8">Schedule an appointment with our experienced physicians</p>
                        <Link href="/contact" className="inline-block bg-white text-sky-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">BOOK APPOINTMENT</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
