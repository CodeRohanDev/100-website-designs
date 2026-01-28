import Link from "next/link";
import Image from "next/image";

export default function Attorneys() {
    return (
        <div className="min-h-screen bg-white">
            <section className="relative h-[60vh] flex items-center bg-gradient-to-r from-blue-900 to-red-900">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl md:text-7xl font-black mb-6">OUR ATTORNEYS</h1>
                    <p className="text-3xl max-w-3xl font-bold">Trial-tested fighters who win</p>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 space-y-16">
                    {[
                        { name: "JAMES VICTORY", title: "FOUNDING PARTNER", exp: "25 years experience • $200M+ recovered", img: "photo-1560250097-0b93528c311a" },
                        { name: "MARIA RODRIGUEZ", title: "SENIOR PARTNER", exp: "20 years experience • 500+ cases won", img: "photo-1573496359142-b8d87734a5a2" },
                        { name: "DAVID CHEN", title: "PARTNER", exp: "15 years experience • Trial specialist", img: "photo-1507003211169-0a1dd7228f2d" }
                    ].map((attorney, i) => (
                        <div key={i} className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-white p-10 border-l-4 border-blue-800 shadow-xl">
                            <div className="relative h-[400px]">
                                <Image src={`https://images.unsplash.com/${attorney.img}?w=400&q=80`} alt={attorney.name} fill className="object-cover" />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-black mb-2 text-gray-900">{attorney.name}</h2>
                                <p className="text-red-600 text-2xl font-black mb-6">{attorney.title}</p>
                                <p className="text-xl text-gray-700 font-bold mb-6">{attorney.exp}</p>
                                <p className="text-gray-700 leading-relaxed text-lg">Aggressive trial attorney with proven track record of winning maximum compensation for injured clients. Not afraid to take cases to court and fight insurance companies.</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-20 bg-blue-900 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-black mb-6">READY TO WIN?</h2>
                    <a href="tel:5559462273" className="inline-block bg-red-600 text-white px-12 py-5 font-black hover:bg-red-700 transition text-2xl">
                        CALL (555) WIN-CASE
                    </a>
                </div>
            </section>
        </div>
    );
}
