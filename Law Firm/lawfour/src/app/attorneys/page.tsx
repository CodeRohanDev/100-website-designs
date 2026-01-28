import Link from "next/link";
import Image from "next/image";

export default function Attorneys() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-br from-teal-600 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Our Legal Team
                    </h1>
                    <p className="text-2xl max-w-3xl">
                        Experienced immigration attorneys dedicated to your success
                    </p>
                </div>
            </section>

            {/* Attorneys Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {/* Attorney 1 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="relative h-[400px] rounded-2xl overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
                                    alt="Maria Elena Rodriguez"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-gray-900">Maria Elena Rodriguez, Esq.</h2>
                                <p className="text-teal-600 text-xl font-bold mb-6">Founding Attorney</p>
                                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                    Maria Elena is the daughter of Cuban immigrants and founded New Horizons to help families like hers achieve their American dream. With 15 years of experience, she's helped over 3,000 families navigate the immigration system.
                                </p>
                                <div className="space-y-3 text-gray-700">
                                    <p><span className="text-teal-600 font-bold">Education:</span> University of Miami School of Law, J.D.</p>
                                    <p><span className="text-teal-600 font-bold">Bar Admissions:</span> Florida, U.S. District Court</p>
                                    <p><span className="text-teal-600 font-bold">Languages:</span> English, Spanish, Portuguese</p>
                                    <p><span className="text-teal-600 font-bold">Specialties:</span> Family Immigration, Deportation Defense, Asylum</p>
                                    <p><span className="text-teal-600 font-bold">Recognition:</span> Top Immigration Attorney - Miami Magazine 2024</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 2 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="relative h-[400px] rounded-2xl overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                                    alt="James Chen"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-gray-900">James Chen, Esq.</h2>
                                <p className="text-orange-600 text-xl font-bold mb-6">Senior Attorney</p>
                                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                    James specializes in employment-based immigration and has successfully handled over 1,000 H-1B and green card cases for professionals and companies. He came to the U.S. as an international student and understands the challenges firsthand.
                                </p>
                                <div className="space-y-3 text-gray-700">
                                    <p><span className="text-orange-600 font-bold">Education:</span> Georgetown University Law Center, J.D.</p>
                                    <p><span className="text-orange-600 font-bold">Bar Admissions:</span> Florida, New York</p>
                                    <p><span className="text-orange-600 font-bold">Languages:</span> English, Mandarin, Cantonese</p>
                                    <p><span className="text-orange-600 font-bold">Specialties:</span> Employment Visas, PERM, EB-1/EB-2/EB-3</p>
                                    <p><span className="text-orange-600 font-bold">Recognition:</span> Rising Star in Immigration Law - Super Lawyers 2025</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 3 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="relative h-[400px] rounded-2xl overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80"
                                    alt="Fatima Hassan"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-gray-900">Fatima Hassan, Esq.</h2>
                                <p className="text-teal-600 text-xl font-bold mb-6">Associate Attorney</p>
                                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                    Fatima is passionate about asylum and refugee law. As a former refugee herself, she brings deep empathy and understanding to her work defending vulnerable populations in removal proceedings.
                                </p>
                                <div className="space-y-3 text-gray-700">
                                    <p><span className="text-teal-600 font-bold">Education:</span> Florida International University College of Law, J.D.</p>
                                    <p><span className="text-teal-600 font-bold">Bar Admissions:</span> Florida</p>
                                    <p><span className="text-teal-600 font-bold">Languages:</span> English, Arabic, French</p>
                                    <p><span className="text-teal-600 font-bold">Specialties:</span> Asylum, Deportation Defense, Humanitarian Cases</p>
                                    <p><span className="text-teal-600 font-bold">Recognition:</span> Pro Bono Attorney of the Year - Florida Bar 2024</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 4 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="relative h-[400px] rounded-2xl overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                                    alt="Carlos Mendes"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-gray-900">Carlos Mendes, Esq.</h2>
                                <p className="text-orange-600 text-xl font-bold mb-6">Associate Attorney</p>
                                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                    Carlos focuses on citizenship and naturalization, helping clients achieve their dream of becoming U.S. citizens. He's guided over 800 clients through the naturalization process with a 99% success rate.
                                </p>
                                <div className="space-y-3 text-gray-700">
                                    <p><span className="text-orange-600 font-bold">Education:</span> University of Florida Levin College of Law, J.D.</p>
                                    <p><span className="text-orange-600 font-bold">Bar Admissions:</span> Florida</p>
                                    <p><span className="text-orange-600 font-bold">Languages:</span> English, Spanish, Portuguese</p>
                                    <p><span className="text-orange-600 font-bold">Specialties:</span> Citizenship, Naturalization, Family Immigration</p>
                                    <p><span className="text-orange-600 font-bold">Background:</span> Former USCIS officer with insider knowledge</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 5 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="relative h-[400px] rounded-2xl overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80"
                                    alt="Jean-Pierre Dubois"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-gray-900">Jean-Pierre Dubois, Esq.</h2>
                                <p className="text-teal-600 text-xl font-bold mb-6">Associate Attorney</p>
                                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                                    Jean-Pierre specializes in complex waiver cases and appeals. His meticulous approach and creative legal strategies have helped clients overcome seemingly insurmountable obstacles.
                                </p>
                                <div className="space-y-3 text-gray-700">
                                    <p><span className="text-teal-600 font-bold">Education:</span> Boston College Law School, J.D.</p>
                                    <p><span className="text-teal-600 font-bold">Bar Admissions:</span> Florida, Massachusetts</p>
                                    <p><span className="text-teal-600 font-bold">Languages:</span> English, French, Haitian Creole</p>
                                    <p><span className="text-teal-600 font-bold">Specialties:</span> Waivers, Appeals, Complex Cases</p>
                                    <p><span className="text-teal-600 font-bold">Recognition:</span> 95% success rate in waiver applications</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Stats */}
            <section className="py-20 bg-gradient-to-r from-teal-600 to-orange-500 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Our Collective Experience</h2>
                        <div className="w-24 h-1 bg-white mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "50+", label: "Years Combined Experience" },
                            { number: "5000+", label: "Cases Successfully Resolved" },
                            { number: "10+", label: "Languages Spoken" },
                            { number: "98%", label: "Client Satisfaction Rate" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                                <div className="text-teal-100">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6 text-gray-900">Ready to Work With Our Team?</h2>
                    <p className="text-xl mb-10 text-gray-600">
                        Schedule a free consultation with one of our experienced attorneys
                    </p>
                    <Link href="/contact" className="inline-block bg-gradient-to-r from-teal-600 to-orange-500 text-white px-12 py-4 rounded-full font-bold hover:shadow-lg transition">
                        Contact Us Today
                    </Link>
                </div>
            </section>
        </div>
    );
}
