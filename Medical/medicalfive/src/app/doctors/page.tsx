import Image from "next/image";
import Link from "next/link";

export default function Doctors() {
    const doctors = [
        { name: "Dr. Jennifer Williams", specialty: "OB/GYN", credentials: "MD, FACOG", experience: "18 years experience", image: "photo-1559839734-2b71ea197ec2" },
        { name: "Dr. Maria Garcia", specialty: "Maternal-Fetal Medicine", credentials: "MD, Board Certified", experience: "15 years experience", image: "photo-1594824476967-48c8b964273f" },
        { name: "Dr. Lisa Chen", specialty: "Reproductive Endocrinology", credentials: "MD, PhD", experience: "12 years experience", image: "photo-1573496359142-b8d87734a5a2" },
        { name: "Dr. Sarah Anderson", specialty: "Gynecology & Wellness", credentials: "MD, FACOG", experience: "10 years experience", image: "photo-1551836022-d5d88e9218df" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-rose-500 to-purple-600">
                <Image src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=1920&q=80" alt="Doctors" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Our Physicians</h1>
                        <p className="text-2xl">Expert women's health specialists</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {doctors.map((doctor, index) => (
                            <div key={index} className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                                <div className="relative h-80">
                                    <Image src={`https://images.unsplash.com/${doctor.image}?w=800&q=80`} alt={doctor.name} fill className="object-cover" />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-3xl font-bold mb-2 text-gray-900">{doctor.name}</h3>
                                    <p className="text-xl text-rose-600 font-bold mb-2">{doctor.specialty}</p>
                                    <p className="text-gray-700 mb-1">{doctor.credentials}</p>
                                    <p className="text-gray-600">{doctor.experience}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center bg-gradient-to-r from-rose-500 to-purple-600 text-white p-12 rounded-2xl">
                        <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
                        <p className="text-xl mb-8">Schedule with one of our specialists</p>
                        <Link href="/contact" className="inline-block bg-white text-rose-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">BOOK NOW</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
