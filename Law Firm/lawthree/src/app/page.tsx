import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
          alt="Justice"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="text-red-600 text-xl font-bold mb-4 uppercase tracking-wider">
            AVAILABLE 24/7 FOR ARRESTS
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 uppercase tracking-tight">
            FIGHT BACK.<br />
            <span className="text-red-600">WIN YOUR CASE.</span>
          </h1>
          <p className="text-2xl md:text-3xl mb-10 max-w-3xl font-semibold">
            Aggressive criminal defense attorneys who never back down
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="bg-red-600 text-white px-10 py-5 font-bold hover:bg-red-700 transition text-center uppercase tracking-wide text-lg">
              CALL NOW: (555) 345-6789
            </Link>
            <Link href="/practice-areas" className="border-2 border-red-600 text-white px-10 py-5 font-bold hover:bg-red-600 transition text-center uppercase tracking-wide text-lg">
              OUR DEFENSE SERVICES
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-red-600 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-2xl font-bold uppercase">
            🚨 ARRESTED? CALL US IMMEDIATELY - WE ANSWER 24/7/365 🚨
          </p>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 uppercase">WE DEFEND ALL CRIMINAL CHARGES</h2>
            <div className="w-32 h-1 bg-red-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "DUI / DWI", desc: "Aggressive defense against drunk driving charges" },
              { title: "DRUG CRIMES", desc: "Possession, trafficking, manufacturing defense" },
              { title: "ASSAULT & BATTERY", desc: "Defending violent crime accusations" },
              { title: "THEFT & BURGLARY", desc: "Property crime defense strategies" },
              { title: "WHITE COLLAR", desc: "Fraud, embezzlement, financial crimes" },
              { title: "DOMESTIC VIOLENCE", desc: "Protecting your rights in family disputes" },
              { title: "WEAPONS CHARGES", desc: "Illegal possession and firearms offenses" },
              { title: "SEX CRIMES", desc: "Serious allegations require serious defense" },
              { title: "HOMICIDE", desc: "Murder and manslaughter defense" }
            ].map((area, i) => (
              <div key={i} className="bg-black p-8 border-l-4 border-red-600 hover:bg-zinc-800 transition">
                <h3 className="text-2xl font-bold mb-4 text-red-600 uppercase">{area.title}</h3>
                <p className="text-gray-300 mb-4">{area.desc}</p>
                <Link href="/practice-areas" className="text-red-600 font-bold hover:text-red-500 uppercase">
                  LEARN MORE →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 uppercase">WHY JUSTICE DEFENDERS</h2>
            <div className="w-32 h-1 bg-red-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "1000+", label: "CASES WON" },
              { number: "24/7", label: "EMERGENCY RESPONSE" },
              { number: "92%", label: "SUCCESS RATE" },
              { number: "50+", label: "YEARS EXPERIENCE" }
            ].map((stat, i) => (
              <div key={i} className="text-center border-2 border-red-600 p-8">
                <div className="text-6xl font-bold text-red-600 mb-2">{stat.number}</div>
                <div className="text-gray-300 font-bold uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 uppercase">OUR AGGRESSIVE DEFENSE STRATEGY</h2>
            <div className="w-32 h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto uppercase font-semibold">
              WE DON'T JUST DEFEND - WE ATTACK
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-black p-10 border-l-4 border-red-600">
              <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">IMMEDIATE ACTION</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                The first 48 hours are critical. We respond immediately to arrests, securing your release and protecting your rights from the moment you call.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our attorneys are available 24/7 because we know criminal charges don't wait for business hours.
              </p>
            </div>
            <div className="bg-black p-10 border-l-4 border-red-600">
              <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">THOROUGH INVESTIGATION</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                We leave no stone unturned. Our team investigates every detail, challenges evidence, and finds weaknesses in the prosecution's case.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We hire expert witnesses, conduct independent investigations, and build the strongest defense possible.
              </p>
            </div>
            <div className="bg-black p-10 border-l-4 border-red-600">
              <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">AGGRESSIVE LITIGATION</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                We're not afraid to take your case to trial. Our attorneys are experienced litigators who fight hard in the courtroom.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We challenge illegal searches, suppress evidence, and cross-examine witnesses aggressively.
              </p>
            </div>
            <div className="bg-black p-10 border-l-4 border-red-600">
              <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">PROTECT YOUR FUTURE</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                A criminal conviction can destroy your life. We fight to protect your freedom, your career, and your reputation.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our goal is dismissal, acquittal, or reduced charges - nothing less.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 uppercase">CLIENT VICTORIES</h2>
            <div className="w-32 h-1 bg-red-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                text: "They got my DUI charges completely dismissed. The evidence was suppressed and I walked away free. Best decision I ever made.",
                author: "JAMES T.",
                result: "DUI - DISMISSED"
              },
              {
                text: "Facing 10 years for drug charges. Justice Defenders fought hard and got it reduced to probation. They saved my life.",
                author: "MARCUS R.",
                result: "DRUG TRAFFICKING - PROBATION"
              },
              {
                text: "Assault charges that could have ruined my career. They proved self-defense and I was acquitted. Incredible attorneys.",
                author: "DAVID K.",
                result: "ASSAULT - NOT GUILTY"
              },
              {
                text: "Available 24/7 when I was arrested. They were at the station within an hour and got me released immediately.",
                author: "SARAH M.",
                result: "THEFT - CHARGES DROPPED"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-zinc-900 p-8 border-l-4 border-red-600">
                <p className="text-lg text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t border-red-600 pt-4">
                  <p className="font-bold text-white uppercase">{testimonial.author}</p>
                  <p className="text-red-600 font-bold uppercase text-sm">{testimonial.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 uppercase">HOW WE FIGHT FOR YOU</h2>
            <div className="w-32 h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto uppercase font-semibold">
              FROM ARREST TO VICTORY
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "EMERGENCY RESPONSE",
                desc: "Call us immediately. We respond 24/7 to arrests and emergencies"
              },
              {
                step: "02",
                title: "CASE ANALYSIS",
                desc: "We investigate every detail and build your defense strategy"
              },
              {
                step: "03",
                title: "AGGRESSIVE DEFENSE",
                desc: "We challenge evidence, negotiate, and fight in court"
              },
              {
                step: "04",
                title: "WIN YOUR CASE",
                desc: "Dismissal, acquittal, or reduced charges - we fight to win"
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-24 h-24 bg-red-600 text-white text-4xl font-bold flex items-center justify-center mx-auto mb-6 border-4 border-white">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3 uppercase">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your Rights */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 uppercase">KNOW YOUR RIGHTS</h2>
            <div className="w-32 h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto uppercase font-semibold">
              WHAT TO DO IF YOU'RE ARRESTED
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "REMAIN SILENT",
                desc: "You have the right to remain silent. DO NOT talk to police without an attorney present. Anything you say WILL be used against you."
              },
              {
                title: "REQUEST AN ATTORNEY",
                desc: "Immediately ask for a lawyer. Say 'I want my attorney' and nothing else. Police must stop questioning you."
              },
              {
                title: "DO NOT CONSENT TO SEARCHES",
                desc: "You have the right to refuse searches of your person, car, or home. Say 'I do not consent to any searches.'"
              },
              {
                title: "CALL US IMMEDIATELY",
                desc: "Contact Justice Defenders as soon as possible. We're available 24/7 and will protect your rights from the start."
              }
            ].map((right, i) => (
              <div key={i} className="bg-zinc-900 p-10 border-l-4 border-red-600">
                <h3 className="text-3xl font-bold mb-4 text-red-600 uppercase">{right.title}</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{right.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Victories */}
      <section className="py-20 bg-red-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 uppercase">RECENT VICTORIES</h2>
            <div className="w-32 h-1 bg-black mx-auto mb-4"></div>
            <p className="text-xl max-w-3xl mx-auto uppercase font-semibold">
              PROVEN RESULTS IN THE COURTROOM
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "MURDER CHARGES DISMISSED",
                desc: "Successfully challenged evidence and witness testimony",
                result: "NOT GUILTY"
              },
              {
                title: "FEDERAL DRUG CASE",
                desc: "Reduced 20-year sentence to 2 years probation",
                result: "MAJOR REDUCTION"
              },
              {
                title: "DUI WITH INJURY",
                desc: "Evidence suppressed due to illegal stop",
                result: "DISMISSED"
              }
            ].map((victory, i) => (
              <div key={i} className="bg-black p-8 border-4 border-white">
                <p className="text-white text-sm font-bold mb-2 uppercase">{victory.result}</p>
                <h3 className="text-3xl font-bold mb-4 uppercase">{victory.title}</h3>
                <p className="text-gray-300">{victory.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-zinc-900">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 uppercase">COMMON QUESTIONS</h2>
            <div className="w-32 h-1 bg-red-600 mx-auto"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "WHAT SHOULD I DO IF I'M ARRESTED?",
                a: "Remain silent, request an attorney immediately, and call Justice Defenders 24/7 at (555) 345-6789. Do not answer questions or consent to searches without legal representation."
              },
              {
                q: "HOW MUCH DO YOUR SERVICES COST?",
                a: "We offer free consultations and flexible payment plans. Criminal defense fees vary based on case complexity. We'll discuss all costs upfront - no hidden fees."
              },
              {
                q: "CAN YOU GET MY CHARGES DISMISSED?",
                a: "Every case is different, but we fight aggressively for dismissal, acquittal, or reduced charges. We've successfully defended thousands of cases with a 92% success rate."
              },
              {
                q: "DO I NEED A LAWYER FOR A MISDEMEANOR?",
                a: "YES. Even misdemeanors can result in jail time, fines, and a permanent criminal record. Don't risk your future - get experienced legal representation."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-black p-8 border-l-4 border-red-600">
                <h3 className="text-2xl font-bold mb-3 text-red-600 uppercase">{faq.q}</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-red-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-bold mb-6 uppercase">DON'T WAIT. CALL NOW.</h2>
          <p className="text-2xl mb-10 uppercase font-semibold">
            24/7 EMERGENCY CRIMINAL DEFENSE
          </p>
          <Link href="/contact" className="inline-block bg-black text-white px-16 py-6 font-bold hover:bg-zinc-900 transition uppercase text-2xl">
            (555) 345-6789
          </Link>
        </div>
      </section>
    </div>
  );
}
