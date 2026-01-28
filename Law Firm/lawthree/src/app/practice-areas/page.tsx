import Link from "next/link";
import Image from "next/image";

export default function PracticeAreas() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center">
                <Image
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
                    alt="Criminal Defense"
                    fill
                    className="object-cover opacity-30"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <h1 className="text-6xl md:text-7xl font-bold mb-6 uppercase">
                        CRIMINAL <span className="text-red-600">DEFENSE</span>
                    </h1>
                    <p className="text-2xl max-w-3xl font-semibold uppercase">
                        WE DEFEND ALL CRIMINAL CHARGES - NO CASE TOO SERIOUS
                    </p>
                </div>
            </section>

            {/* Practice Areas Grid */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-12">
                        {/* DUI/DWI */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">DUI / DWI DEFENSE</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Arrested for drunk driving? We fight DUI and DWI charges aggressively. We challenge breathalyzer results, field sobriety tests, and the legality of traffic stops.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• First-time DUI offenses</li>
                                <li>• Multiple DUI convictions</li>
                                <li>• DUI with injury or property damage</li>
                                <li>• Refusal to submit to chemical testing</li>
                                <li>• License suspension hearings</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> We've gotten hundreds of DUI charges dismissed or reduced through aggressive defense tactics.
                            </p>
                        </div>

                        {/* Drug Crimes */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">DRUG CRIME DEFENSE</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Drug charges carry severe penalties including mandatory minimum sentences. We challenge illegal searches, question evidence handling, and fight for your freedom.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• Drug possession (marijuana, cocaine, heroin, methamphetamine)</li>
                                <li>• Drug trafficking and distribution</li>
                                <li>• Drug manufacturing</li>
                                <li>• Prescription drug fraud</li>
                                <li>• Federal drug charges</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> Successfully defended clients facing 20+ year sentences, achieving dismissals and probation.
                            </p>
                        </div>

                        {/* Assault & Battery */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">ASSAULT & BATTERY</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Violent crime charges require aggressive defense. We investigate self-defense claims, challenge witness credibility, and fight false accusations.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• Simple assault and battery</li>
                                <li>• Aggravated assault</li>
                                <li>• Assault with a deadly weapon</li>
                                <li>• Assault causing serious bodily injury</li>
                                <li>• Bar fights and altercations</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> Proven self-defense and achieved not guilty verdicts in numerous assault cases.
                            </p>
                        </div>

                        {/* Theft & Burglary */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">THEFT & BURGLARY</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Property crime charges can result in jail time and restitution. We challenge evidence, question identification, and negotiate favorable outcomes.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• Shoplifting and retail theft</li>
                                <li>• Burglary and breaking & entering</li>
                                <li>• Grand theft auto</li>
                                <li>• Robbery</li>
                                <li>• Receiving stolen property</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> Secured dismissals and reduced charges through evidence challenges and negotiation.
                            </p>
                        </div>

                        {/* White Collar Crimes */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">WHITE COLLAR CRIMES</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Financial crimes often involve complex evidence and federal charges. We have the expertise to defend against sophisticated white collar prosecutions.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• Fraud (wire, mail, credit card, insurance)</li>
                                <li>• Embezzlement</li>
                                <li>• Money laundering</li>
                                <li>• Identity theft</li>
                                <li>• Tax evasion</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> Successfully defended clients in federal court against complex financial crime charges.
                            </p>
                        </div>

                        {/* Domestic Violence */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">DOMESTIC VIOLENCE</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Domestic violence charges carry serious consequences including restraining orders and loss of gun rights. We fight false accusations and protect your rights.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• Domestic battery</li>
                                <li>• Violation of protective orders</li>
                                <li>• Spousal abuse</li>
                                <li>• Child abuse allegations</li>
                                <li>• Stalking and harassment</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> Proven false accusations and achieved dismissals in domestic violence cases.
                            </p>
                        </div>

                        {/* Weapons Charges */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">WEAPONS CHARGES</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Gun charges carry mandatory minimum sentences in many cases. We challenge illegal searches and fight to protect your Second Amendment rights.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• Illegal possession of firearms</li>
                                <li>• Carrying concealed weapon without permit</li>
                                <li>• Felon in possession of firearm</li>
                                <li>• Possession of prohibited weapons</li>
                                <li>• Gun trafficking</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> Successfully suppressed evidence from illegal searches, leading to dismissals.
                            </p>
                        </div>

                        {/* Sex Crimes */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">SEX CRIME DEFENSE</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Sex crime allegations can destroy your life even before conviction. We provide aggressive, confidential defense against all sex crime charges.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• Sexual assault and rape</li>
                                <li>• Child molestation allegations</li>
                                <li>• Statutory rape</li>
                                <li>• Internet sex crimes</li>
                                <li>• Sex offender registration issues</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> Achieved not guilty verdicts and dismissals through aggressive cross-examination and expert testimony.
                            </p>
                        </div>

                        {/* Homicide */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-4 text-red-600 uppercase">HOMICIDE DEFENSE</h2>
                            <p className="text-xl text-gray-300 leading-relaxed mb-4">
                                Murder charges are the most serious criminal allegations. We provide the most aggressive defense possible, leaving no stone unturned.
                            </p>
                            <ul className="text-gray-300 space-y-2 mb-4">
                                <li>• First-degree murder</li>
                                <li>• Second-degree murder</li>
                                <li>• Voluntary manslaughter</li>
                                <li>• Involuntary manslaughter</li>
                                <li>• Vehicular homicide</li>
                            </ul>
                            <p className="text-gray-300 text-lg">
                                <span className="text-red-600 font-bold">RESULT:</span> Successfully defended clients in murder trials, achieving not guilty verdicts and reduced charges.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-red-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold mb-6 uppercase">FACING CRIMINAL CHARGES?</h2>
                    <p className="text-2xl mb-10 uppercase font-semibold">
                        CALL NOW - WE'RE AVAILABLE 24/7
                    </p>
                    <Link href="/contact" className="inline-block bg-black text-white px-12 py-5 font-bold hover:bg-zinc-900 transition uppercase text-xl">
                        (555) 345-6789
                    </Link>
                </div>
            </section>
        </div>
    );
}
