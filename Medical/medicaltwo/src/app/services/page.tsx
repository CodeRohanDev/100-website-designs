import Image from "next/image";
import Link from "next/link";

export default function Services() {
    const services = [
        { name: "Cardiac Imaging", description: "Advanced imaging including echocardiography, cardiac CT, cardiac MRI, and nuclear cardiology for accurate diagnosis.", icon: "🫀", image: "photo-1628348068343-c6a848d2b6dd" },
        { name: "Interventional Cardiology", description: "Minimally invasive procedures including angioplasty, stent placement, and catheter-based treatments.", icon: "⚡", image: "photo-1579154204601-01588f351e67" },
        { name: "Electrophysiology", description: "Diagnosis and treatment of heart rhythm disorders, pacemaker implantation, and ablation therapy.", icon: "💓", image: "photo-1584820927498-cfe5211fd8bf" },
        { name: "Heart Failure Management", description: "Comprehensive care programs for patients with heart failure including medication management and device therapy.", icon: "🩺", image: "photo-1551076805-e1869033e561" },
        { name: "Preventive Cardiology", description: "Risk assessment, screening programs, and lifestyle counseling to prevent heart disease.", icon: "🔬", image: "photo-1576091160399-112ba8d25d1d" },
        { name: "Cardiac Rehabilitation", description: "Supervised exercise programs and education to help patients recover and improve heart health.", icon: "🏃", image: "photo-1571019614242-c5c5dee9f50b" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-red-600 to-blue-900">
                <Image src="https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=1920&q=80" alt="Services" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Cardiac Services</h1>
                        <p className="text-2xl">Comprehensive cardiovascular care</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-gradient-to-br from-red-50 to-blue-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition border-t-4 border-red-600">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${service.image}?w=800&q=80`} alt={service.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg">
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

                    <div className="mt-16 text-center bg-gradient-to-r from-red-600 to-blue-900 text-white p-12 rounded-xl">
                        <h2 className="text-4xl font-bold mb-4">Need Cardiac Care?</h2>
                        <p className="text-xl mb-8">Consult with our experienced cardiologists</p>
                        <Link href="/contact" className="inline-block bg-white text-red-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">SCHEDULE CONSULTATION</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
