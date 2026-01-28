import Link from "next/link";

export default function PracticeAreas() {
    const cases = [
        { title: "CAR ACCIDENTS", desc: "Rear-end collisions, T-bone accidents, head-on crashes, hit-and-run, DUI accidents. We fight for full compensation for your injuries, vehicle damage, and lost wages.", icon: "🚗" },
        { title: "TRUCK ACCIDENTS", desc: "Commercial truck crashes, 18-wheeler accidents, delivery truck collisions. We take on big trucking companies and their insurance teams.", icon: "🚛" },
        { title: "MOTORCYCLE ACCIDENTS", desc: "Protecting riders' rights. We understand the unique challenges motorcyclists face and fight for maximum compensation.", icon: "🏍️" },
        { title: "SLIP & FALL", desc: "Premises liability claims for injuries on someone else's property. Wet floors, broken stairs, poor lighting, negligent maintenance.", icon: "⚠️" },
        { title: "MEDICAL MALPRACTICE", desc: "Surgical errors, misdiagnosis, medication mistakes, birth injuries. Holding doctors and hospitals accountable for negligence.", icon: "🏥" },
        { title: "WRONGFUL DEATH", desc: "Justice for families who lost loved ones due to negligence. We fight for compensation and accountability.", icon: "⚖️" },
        { title: "DOG BITES", desc: "Serious injuries from dog attacks. Owners are responsible for their pets' actions. We get you compensation.", icon: "🐕" },
        { title: "PEDESTRIAN ACCIDENTS", desc: "Crosswalk accidents, sidewalk injuries. Pedestrians have rights and we protect them.", icon: "🚶" }
    ];

    return (
        <div className="min-h-screen bg-white">
            <section className="relative h-[60vh] flex items-center bg-gradient-to-r from-blue-900 to-red-900">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl md:text-7xl font-black mb-6">CASE TYPES WE WIN</h1>
                    <p className="text-3xl max-w-3xl font-bold">All personal injury cases • Maximum compensation</p>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {cases.map((caseType, i) => (
                            <div key={i} className="bg-white p-10 border-l-4 border-blue-800 shadow-lg">
                                <div className="text-6xl mb-4">{caseType.icon}</div>
                                <h2 className="text-3xl font-black mb-4 text-gray-900">{caseType.title}</h2>
                                <p className="text-gray-700 leading-relaxed text-lg">{caseType.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-red-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-black mb-6">INJURED? CALL NOW.</h2>
                    <p className="text-2xl mb-10 font-bold">FREE CONSULTATION • NO FEES UNLESS WE WIN</p>
                    <a href="tel:5559462273" className="inline-block bg-white text-red-600 px-12 py-5 font-black hover:bg-gray-100 transition text-2xl">
                        (555) WIN-CASE
                    </a>
                </div>
            </section>
        </div>
    );
}
