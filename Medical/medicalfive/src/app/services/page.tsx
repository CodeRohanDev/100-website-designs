import Image from "next/image";
import Link from "next/link";

export default function Services() {
    const services = [
        { name: "Obstetrics & Prenatal Care", description: "Comprehensive maternity care from conception through delivery and postpartum support.", icon: "🤰", image: "photo-1493894473891-10fc1e5dbd22" },
        { name: "Gynecology Services", description: "Annual exams, Pap smears, and treatment for gynecological conditions.", icon: "🌺", image: "photo-1576091160399-112ba8d25d1d" },
        { name: "Family Planning", description: "Birth control options, counseling, and reproductive health services.", icon: "💊", image: "photo-1584820927498-cfe5211fd8bf" },
        { name: "Menopause Management", description: "Hormone therapy, symptom relief, and wellness support during menopause.", icon: "🌡️", image: "photo-1551076805-e1869033e561" },
        { name: "Fertility Services", description: "Evaluation, counseling, and treatment options for conception challenges.", icon: "🔬", image: "photo-1579154204601-01588f351e67" },
        { name: "Wellness & Prevention", description: "Preventive screenings, health education, and lifestyle counseling.", icon: "💝", image: "photo-1559839734-2b71ea197ec2" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-rose-500 to-purple-600">
                <Image src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1920&q=80" alt="Services" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Women's Health Services</h1>
                        <p className="text-2xl">Comprehensive care for every stage</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${service.image}?w=800&q=80`} alt={service.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-gradient-to-r from-rose-500 to-purple-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg">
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

                    <div className="mt-16 text-center bg-gradient-to-r from-rose-500 to-purple-600 text-white p-12 rounded-2xl">
                        <h2 className="text-4xl font-bold mb-4">Schedule Your Appointment</h2>
                        <p className="text-xl mb-8">We're here for you</p>
                        <Link href="/contact" className="inline-block bg-white text-rose-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">BOOK NOW</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
