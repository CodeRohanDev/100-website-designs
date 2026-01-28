import Link from "next/link";
import Image from "next/image";

export default function Attorneys() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-br from-purple-900 to-amber-900">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Our Attorneys
                    </h1>
                    <p className="text-2xl max-w-3xl leading-relaxed">
                        Experienced estate planning professionals dedicated to protecting your legacy
                    </p>
                </div>
            </section>

            {/* Attorneys Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {/* Attorney 1 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-stone-50 p-10 border-l-4 border-purple-700 shadow-lg">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                                    alt="William Harrison"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-stone-900">William Harrison, Esq.</h2>
                                <p className="text-purple-700 text-xl font-bold mb-6">Founding Partner</p>
                                <p className="text-xl text-stone-700 leading-relaxed mb-6">
                                    William founded Legacy & Trust in 1985 and has over 40 years of experience in estate planning and elder law. He's helped thousands of families preserve their wealth and plan for the future.
                                </p>
                                <div className="space-y-3 text-stone-700">
                                    <p><span className="text-purple-700 font-bold">Education:</span> Harvard Law School, J.D.; Boston College, B.A.</p>
                                    <p><span className="text-purple-700 font-bold">Bar Admissions:</span> Massachusetts, U.S. Tax Court</p>
                                    <p><span className="text-purple-700 font-bold">Certifications:</span> Board Certified Estate Planning Specialist</p>
                                    <p><span className="text-purple-700 font-bold">Specialties:</span> Complex Estate Planning, Tax Planning, Trusts</p>
                                    <p><span className="text-purple-700 font-bold">Recognition:</span> Super Lawyers - 20 Years, Best Lawyers in America</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 2 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-stone-50 p-10 border-l-4 border-amber-600 shadow-lg">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
                                    alt="Catherine Morrison"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-stone-900">Catherine Morrison, Esq.</h2>
                                <p className="text-amber-700 text-xl font-bold mb-6">Senior Partner</p>
                                <p className="text-xl text-stone-700 leading-relaxed mb-6">
                                    Catherine specializes in elder law and Medicaid planning. With 25 years of experience, she's helped hundreds of families navigate long-term care planning while protecting their assets.
                                </p>
                                <div className="space-y-3 text-stone-700">
                                    <p><span className="text-amber-700 font-bold">Education:</span> Boston University School of Law, J.D.; Wellesley College, B.A.</p>
                                    <p><span className="text-amber-700 font-bold">Bar Admissions:</span> Massachusetts</p>
                                    <p><span className="text-amber-700 font-bold">Certifications:</span> Certified Elder Law Attorney (CELA)</p>
                                    <p><span className="text-amber-700 font-bold">Specialties:</span> Elder Law, Medicaid Planning, Long-Term Care</p>
                                    <p><span className="text-amber-700 font-bold">Recognition:</span> Top Elder Law Attorney - Boston Magazine</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 3 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-stone-50 p-10 border-l-4 border-purple-700 shadow-lg">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                                    alt="Michael Chen"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-stone-900">Michael Chen, Esq.</h2>
                                <p className="text-purple-700 text-xl font-bold mb-6">Partner</p>
                                <p className="text-xl text-stone-700 leading-relaxed mb-6">
                                    Michael focuses on business succession planning and asset protection. He helps business owners create comprehensive plans to transition their companies to the next generation.
                                </p>
                                <div className="space-y-3 text-stone-700">
                                    <p><span className="text-purple-700 font-bold">Education:</span> Georgetown University Law Center, J.D.; MIT, B.S.</p>
                                    <p><span className="text-purple-700 font-bold">Bar Admissions:</span> Massachusetts, New York</p>
                                    <p><span className="text-purple-700 font-bold">Specialties:</span> Business Succession, Asset Protection, Family Businesses</p>
                                    <p><span className="text-purple-700 font-bold">Recognition:</span> Rising Star - Super Lawyers, 40 Under 40</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 4 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-stone-50 p-10 border-l-4 border-amber-600 shadow-lg">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80"
                                    alt="Sarah Thompson"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 text-stone-900">Sarah Thompson, Esq.</h2>
                                <p className="text-amber-700 text-xl font-bold mb-6">Associate Attorney</p>
                                <p className="text-xl text-stone-700 leading-relaxed mb-6">
                                    Sarah specializes in probate administration and trust administration. She guides executors and trustees through the complex process of settling estates with compassion and efficiency.
                                </p>
                                <div className="space-y-3 text-stone-700">
                                    <p><span className="text-amber-700 font-bold">Education:</span> Suffolk University Law School, J.D.; Boston College, B.A.</p>
                                    <p><span className="text-amber-700 font-bold">Bar Admissions:</span> Massachusetts</p>
                                    <p><span className="text-amber-700 font-bold">Specialties:</span> Probate, Trust Administration, Estate Settlement</p>
                                    <p><span className="text-amber-700 font-bold">Recognition:</span> Pro Bono Service Award</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Stats */}
            <section className="py-20 bg-gradient-to-br from-purple-900 to-purple-800 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Our Collective Experience</h2>
                        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "100+", label: "Years Combined Experience" },
                            { number: "3000+", label: "Estates Planned" },
                            { number: "$2B+", label: "Assets Protected" },
                            { number: "100%", label: "Client Satisfaction" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-5xl font-bold mb-2 text-amber-400">{stat.number}</div>
                                <div className="text-purple-200">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6 text-stone-900">Work With Our Experienced Team</h2>
                    <p className="text-xl mb-10 text-stone-600">
                        Schedule a consultation with one of our estate planning attorneys
                    </p>
                    <Link href="/contact" className="inline-block bg-gradient-to-r from-purple-700 to-amber-600 text-white px-12 py-4 font-bold hover:shadow-lg transition">
                        Contact Us Today
                    </Link>
                </div>
            </section>
        </div>
    );
}
