import Link from "next/link";
import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center">
                <Image
                    src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1920&q=80"
                    alt="Justice Defenders Team"
                    fill
                    className="object-cover opacity-30"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <h1 className="text-6xl md:text-7xl font-bold mb-6 uppercase">
                        ABOUT <span className="text-red-600">JUSTICE DEFENDERS</span>
                    </h1>
                    <p className="text-2xl max-w-3xl font-semibold uppercase">
                        AGGRESSIVE CRIMINAL DEFENSE ATTORNEYS WHO NEVER BACK DOWN
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-5xl font-bold mb-6 uppercase">OUR MISSION</h2>
                            <div className="w-24 h-1 bg-red-600 mb-6"></div>
                            <p className="text-xl text-gray-300 leading-relaxed mb-6">
                                At Justice Defenders, we believe everyone deserves aggressive legal representation when facing criminal charges. Your freedom, your future, and your reputation are on the line.
                            </p>
                            <p className="text-xl text-gray-300 leading-relaxed mb-6">
                                We founded this firm on one principle: FIGHT HARD, FIGHT SMART, AND NEVER GIVE UP. We don't just defend our clients - we go on the offensive against prosecutors who want to take away your freedom.
                            </p>
                            <p className="text-xl text-gray-300 leading-relaxed">
                                With over 50 years of combined experience and more than 1,000 cases won, we have the knowledge, skills, and determination to protect your rights.
                            </p>
                        </div>
                        <div className="relative h-[500px]">
                            <Image
                                src="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=800&q=80"
                                alt="Courtroom"
                                fill
                                className="object-cover border-4 border-red-600"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 uppercase">WHAT WE STAND FOR</h2>
                        <div className="w-32 h-1 bg-red-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "AGGRESSIVE DEFENSE",
                                desc: "We attack the prosecution's case from every angle. We challenge evidence, cross-examine witnesses, and fight for your freedom."
                            },
                            {
                                title: "24/7 AVAILABILITY",
                                desc: "Criminal charges don't wait for business hours. We're available around the clock for arrests and emergencies."
                            },
                            {
                                title: "PROVEN RESULTS",
                                desc: "Our track record speaks for itself. We've won dismissals, acquittals, and reduced charges in thousands of cases."
                            },
                            {
                                title: "CLIENT FOCUSED",
                                desc: "Your case is personal to us. We keep you informed, answer your calls, and fight like your freedom depends on it - because it does."
                            },
                            {
                                title: "EXPERIENCED LITIGATORS",
                                desc: "We're not afraid of trial. Our attorneys are seasoned courtroom fighters who know how to win in front of judges and juries."
                            },
                            {
                                title: "NO BACKING DOWN",
                                desc: "We don't settle for less than the best outcome. We fight until the end and never give up on our clients."
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-zinc-900 p-8 border-l-4 border-red-600">
                                <h3 className="text-2xl font-bold mb-4 text-red-600 uppercase">{value.title}</h3>
                                <p className="text-gray-300 leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 uppercase">WHY CLIENTS CHOOSE US</h2>
                        <div className="w-32 h-1 bg-red-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">IMMEDIATE RESPONSE</h3>
                            <p className="text-gray-300 leading-relaxed text-lg mb-4">
                                When you're arrested, every minute counts. We respond immediately to protect your rights from the moment you call. Our attorneys are available 24/7/365 - nights, weekends, and holidays.
                            </p>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                We'll be at the police station, jail, or courthouse to ensure you're treated fairly and your constitutional rights are protected.
                            </p>
                        </div>
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">THOROUGH INVESTIGATION</h3>
                            <p className="text-gray-300 leading-relaxed text-lg mb-4">
                                We don't just accept the prosecution's version of events. Our team conducts independent investigations, interviews witnesses, and hires expert witnesses when needed.
                            </p>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                We examine every piece of evidence, looking for weaknesses, inconsistencies, and constitutional violations that can get charges dismissed or reduced.
                            </p>
                        </div>
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">COURTROOM WARRIORS</h3>
                            <p className="text-gray-300 leading-relaxed text-lg mb-4">
                                Our attorneys are experienced trial lawyers who aren't afraid to take your case to court. We've tried hundreds of cases and know how to win in front of judges and juries.
                            </p>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                We aggressively cross-examine witnesses, challenge evidence, and present compelling defenses that create reasonable doubt.
                            </p>
                        </div>
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">PROTECT YOUR FUTURE</h3>
                            <p className="text-gray-300 leading-relaxed text-lg mb-4">
                                A criminal conviction can destroy your life - your freedom, your career, your reputation, and your family. We understand what's at stake.
                            </p>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                Our goal is always dismissal or acquittal. When that's not possible, we fight for reduced charges, alternative sentencing, and outcomes that protect your future.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-red-600">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "50+", label: "YEARS COMBINED EXPERIENCE" },
                            { number: "1000+", label: "CASES WON" },
                            { number: "92%", label: "SUCCESS RATE" },
                            { number: "24/7", label: "EMERGENCY AVAILABILITY" }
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
                    <h2 className="text-5xl font-bold mb-6 uppercase">READY TO FIGHT BACK?</h2>
                    <p className="text-2xl mb-10 uppercase font-semibold">
                        CALL NOW FOR 24/7 EMERGENCY DEFENSE
                    </p>
                    <Link href="/contact" className="inline-block bg-red-600 text-white px-12 py-5 font-bold hover:bg-red-700 transition uppercase text-xl">
                        CONTACT US NOW
                    </Link>
                </div>
            </section>
        </div>
    );
}
