import Link from "next/link";
import Image from "next/image";

export default function Attorneys() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center">
                <Image
                    src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=1920&q=80"
                    alt="Legal Team"
                    fill
                    className="object-cover opacity-30"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <h1 className="text-6xl md:text-7xl font-bold mb-6 uppercase">
                        OUR <span className="text-red-600">ATTORNEYS</span>
                    </h1>
                    <p className="text-2xl max-w-3xl font-semibold uppercase">
                        EXPERIENCED CRIMINAL DEFENSE WARRIORS
                    </p>
                </div>
            </section>

            {/* Attorneys Grid */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {/* Attorney 1 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-black p-10 border-l-4 border-red-600">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                                    alt="Marcus Stone"
                                    fill
                                    className="object-cover border-4 border-red-600"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 uppercase">MARCUS STONE</h2>
                                <p className="text-red-600 text-xl font-bold mb-6 uppercase">FOUNDING PARTNER</p>
                                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                                    Marcus Stone is a former prosecutor who now uses his insider knowledge to defend the accused. With 25 years of criminal law experience, he's tried over 300 cases and achieved a 94% success rate.
                                </p>
                                <div className="space-y-3 text-gray-300">
                                    <p><span className="text-red-600 font-bold">EDUCATION:</span> Harvard Law School, J.D.</p>
                                    <p><span className="text-red-600 font-bold">BAR ADMISSIONS:</span> Illinois, Federal Courts</p>
                                    <p><span className="text-red-600 font-bold">SPECIALTIES:</span> Homicide, Drug Trafficking, Federal Crimes</p>
                                    <p><span className="text-red-600 font-bold">NOTABLE CASES:</span> Successfully defended client in high-profile murder trial, achieving not guilty verdict</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 2 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-black p-10 border-l-4 border-red-600">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
                                    alt="Sarah Rodriguez"
                                    fill
                                    className="object-cover border-4 border-red-600"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 uppercase">SARAH RODRIGUEZ</h2>
                                <p className="text-red-600 text-xl font-bold mb-6 uppercase">SENIOR PARTNER</p>
                                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                                    Sarah Rodriguez is known for her aggressive courtroom tactics and relentless defense of her clients. She's won over 200 cases and specializes in DUI defense and violent crimes.
                                </p>
                                <div className="space-y-3 text-gray-300">
                                    <p><span className="text-red-600 font-bold">EDUCATION:</span> Northwestern University School of Law, J.D.</p>
                                    <p><span className="text-red-600 font-bold">BAR ADMISSIONS:</span> Illinois, Indiana</p>
                                    <p><span className="text-red-600 font-bold">SPECIALTIES:</span> DUI/DWI, Assault, Domestic Violence</p>
                                    <p><span className="text-red-600 font-bold">NOTABLE CASES:</span> Achieved dismissal of DUI charges in 85% of cases through evidence suppression</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 3 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-black p-10 border-l-4 border-red-600">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                                    alt="David Chen"
                                    fill
                                    className="object-cover border-4 border-red-600"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 uppercase">DAVID CHEN</h2>
                                <p className="text-red-600 text-xl font-bold mb-6 uppercase">PARTNER</p>
                                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                                    David Chen is a former federal prosecutor with extensive experience in white collar crime and complex drug cases. He brings 15 years of federal court experience to every case.
                                </p>
                                <div className="space-y-3 text-gray-300">
                                    <p><span className="text-red-600 font-bold">EDUCATION:</span> University of Chicago Law School, J.D.</p>
                                    <p><span className="text-red-600 font-bold">BAR ADMISSIONS:</span> Illinois, Federal Courts, 7th Circuit</p>
                                    <p><span className="text-red-600 font-bold">SPECIALTIES:</span> White Collar Crime, Federal Drug Cases, Money Laundering</p>
                                    <p><span className="text-red-600 font-bold">NOTABLE CASES:</span> Reduced 20-year federal drug sentence to 2 years probation</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 4 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-black p-10 border-l-4 border-red-600">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80"
                                    alt="Jennifer Blake"
                                    fill
                                    className="object-cover border-4 border-red-600"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 uppercase">JENNIFER BLAKE</h2>
                                <p className="text-red-600 text-xl font-bold mb-6 uppercase">ASSOCIATE ATTORNEY</p>
                                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                                    Jennifer Blake is a rising star in criminal defense, known for her meticulous case preparation and aggressive cross-examination. She's won 90% of her trials in just 8 years.
                                </p>
                                <div className="space-y-3 text-gray-300">
                                    <p><span className="text-red-600 font-bold">EDUCATION:</span> Loyola University Chicago School of Law, J.D.</p>
                                    <p><span className="text-red-600 font-bold">BAR ADMISSIONS:</span> Illinois</p>
                                    <p><span className="text-red-600 font-bold">SPECIALTIES:</span> Sex Crimes, Theft, Burglary</p>
                                    <p><span className="text-red-600 font-bold">NOTABLE CASES:</span> Won not guilty verdict in sexual assault case through expert witness testimony</p>
                                </div>
                            </div>
                        </div>

                        {/* Attorney 5 */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-black p-10 border-l-4 border-red-600">
                            <div className="relative h-[400px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80"
                                    alt="Robert Martinez"
                                    fill
                                    className="object-cover border-4 border-red-600"
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <h2 className="text-4xl font-bold mb-2 uppercase">ROBERT MARTINEZ</h2>
                                <p className="text-red-600 text-xl font-bold mb-6 uppercase">ASSOCIATE ATTORNEY</p>
                                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                                    Robert Martinez specializes in weapons charges and gang-related cases. His street-smart approach and courtroom experience make him a formidable defender.
                                </p>
                                <div className="space-y-3 text-gray-300">
                                    <p><span className="text-red-600 font-bold">EDUCATION:</span> DePaul University College of Law, J.D.</p>
                                    <p><span className="text-red-600 font-bold">BAR ADMISSIONS:</span> Illinois</p>
                                    <p><span className="text-red-600 font-bold">SPECIALTIES:</span> Weapons Charges, Gang Cases, Juvenile Defense</p>
                                    <p><span className="text-red-600 font-bold">NOTABLE CASES:</span> Successfully suppressed evidence in illegal gun possession case, charges dismissed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Stats */}
            <section className="py-20 bg-red-600">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-5xl font-bold mb-4 uppercase">COMBINED EXPERIENCE</h2>
                        <div className="w-32 h-1 bg-black mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "50+", label: "YEARS EXPERIENCE" },
                            { number: "1000+", label: "CASES WON" },
                            { number: "300+", label: "TRIALS" },
                            { number: "92%", label: "SUCCESS RATE" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-6xl font-bold mb-2">{stat.number}</div>
                                <div className="font-bold uppercase tracking-wide">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-black">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold mb-6 uppercase">NEED A FIGHTER IN YOUR CORNER?</h2>
                    <p className="text-2xl mb-10 uppercase font-semibold">
                        CALL NOW - 24/7 EMERGENCY DEFENSE
                    </p>
                    <Link href="/contact" className="inline-block bg-red-600 text-white px-12 py-5 font-bold hover:bg-red-700 transition uppercase text-xl">
                        CONTACT US NOW
                    </Link>
                </div>
            </section>
        </div>
    );
}
