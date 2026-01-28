import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center bg-gradient-to-r from-blue-900 via-blue-800 to-red-900">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
            alt="Justice"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-white">
          <div className="bg-red-600 inline-block px-6 py-3 font-black text-xl mb-4">
            NO FEES UNLESS WE WIN
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            WE FIGHT.<br />
            <span className="text-red-500">WE WIN.</span>
          </h1>
          <p className="text-2xl md:text-3xl mb-10 max-w-3xl font-bold">
            Maximum compensation for your injuries. Call now for a FREE consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:5559462273" className="bg-red-600 text-white px-10 py-5 font-black hover:bg-red-700 transition text-center text-xl">
              CALL (555) WIN-CASE
            </a>
            <Link href="/contact" className="border-4 border-white text-white px-10 py-5 font-black hover:bg-white hover:text-blue-900 transition text-center text-xl">
              FREE CONSULTATION
            </Link>
          </div>
        </div>
      </section>

      {/* Case Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-900">WE HANDLE ALL INJURY CASES</h2>
            <div className="w-32 h-2 bg-red-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "CAR ACCIDENTS", desc: "Maximum compensation for collision injuries", icon: "🚗" },
              { title: "TRUCK ACCIDENTS", desc: "Taking on big trucking companies", icon: "🚛" },
              { title: "MOTORCYCLE ACCIDENTS", desc: "Protecting riders' rights", icon: "🏍️" },
              { title: "SLIP & FALL", desc: "Premises liability claims", icon: "⚠️" },
              { title: "MEDICAL MALPRACTICE", desc: "Holding doctors accountable", icon: "🏥" },
              { title: "WRONGFUL DEATH", desc: "Justice for families", icon: "⚖️" }
            ].map((type, i) => (
              <div key={i} className="bg-white p-8 border-l-4 border-blue-800 hover:shadow-xl transition">
                <div className="text-5xl mb-4">{type.icon}</div>
                <h3 className="text-2xl font-black mb-3 text-gray-900">{type.title}</h3>
                <p className="text-gray-600 mb-4 font-medium">{type.desc}</p>
                <Link href="/practice-areas" className="text-red-600 font-bold hover:text-red-700">
                  LEARN MORE →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4">WHY CLIENTS CHOOSE VICTORY LEGAL</h2>
            <div className="w-32 h-2 bg-red-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "$500M+", label: "WON FOR CLIENTS" },
              { number: "98%", label: "SUCCESS RATE" },
              { number: "24/7", label: "AVAILABLE" },
              { number: "NO FEE", label: "UNLESS WE WIN" }
            ].map((stat, i) => (
              <div key={i} className="text-center border-4 border-red-600 p-8">
                <div className="text-6xl font-black mb-2 text-red-500">{stat.number}</div>
                <div className="font-bold text-xl">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-900">THE VICTORY LEGAL PROMISE</h2>
            <div className="w-32 h-2 bg-red-600 mx-auto mb-4"></div>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto font-bold">
              We fight aggressively for maximum compensation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-10 border-l-4 border-blue-800">
              <h3 className="text-3xl font-black mb-4 text-blue-900">NO FEES UNLESS WE WIN</h3>
              <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                You pay nothing upfront. We only get paid when we win your case. If we don't win, you don't pay us a dime.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                This means we're motivated to get you the maximum compensation possible.
              </p>
            </div>
            <div className="bg-gray-50 p-10 border-l-4 border-red-600">
              <h3 className="text-3xl font-black mb-4 text-red-700">AGGRESSIVE REPRESENTATION</h3>
              <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                Insurance companies try to pay as little as possible. We fight back hard to get you what you deserve.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Our attorneys are trial-tested warriors who aren't afraid to take your case to court.
              </p>
            </div>
            <div className="bg-gray-50 p-10 border-l-4 border-blue-800">
              <h3 className="text-3xl font-black mb-4 text-blue-900">MAXIMUM COMPENSATION</h3>
              <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                We've recovered over $500 million for our clients. We know how to value your case and fight for every dollar.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Medical bills, lost wages, pain and suffering - we fight for full compensation.
              </p>
            </div>
            <div className="bg-gray-50 p-10 border-l-4 border-red-600">
              <h3 className="text-3xl font-black mb-4 text-red-700">24/7 AVAILABILITY</h3>
              <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                Accidents don't happen on a schedule. We're available 24/7 to take your call and start fighting for you immediately.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Call us anytime, day or night. We'll answer and start working on your case right away.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4">RECENT VICTORIES</h2>
            <div className="w-32 h-2 bg-white mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { amount: "$8.5M", case: "Truck Accident", desc: "Client suffered spinal injuries" },
              { amount: "$5.2M", case: "Medical Malpractice", desc: "Surgical error caused permanent disability" },
              { amount: "$3.7M", case: "Car Accident", desc: "Multiple vehicle collision" }
            ].map((result, i) => (
              <div key={i} className="bg-red-700 p-8 border-4 border-white">
                <div className="text-5xl font-black mb-2">{result.amount}</div>
                <h3 className="text-2xl font-black mb-2">{result.case}</h3>
                <p className="text-red-100">{result.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-900">CLIENT SUCCESS STORIES</h2>
            <div className="w-32 h-2 bg-red-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                text: "Victory Legal got me $2.3 million after my accident. They fought hard and never gave up. I couldn't have asked for better representation.",
                author: "Michael R.",
                case: "Car Accident"
              },
              {
                text: "The insurance company offered me $50,000. Victory Legal got me $850,000! They're aggressive fighters who get results.",
                author: "Sarah T.",
                case: "Slip & Fall"
              },
              {
                text: "After my husband's wrongful death, Victory Legal held the responsible parties accountable. They treated us with compassion while fighting aggressively.",
                author: "Jennifer M.",
                case: "Wrongful Death"
              },
              {
                text: "I was hit by a truck and didn't know what to do. Victory Legal handled everything and got me $4.1 million. They changed my life.",
                author: "David K.",
                case: "Truck Accident"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 border-l-4 border-blue-800 shadow-lg">
                <p className="text-xl text-gray-700 mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="border-t-2 border-gray-200 pt-4">
                  <p className="font-black text-gray-900 text-lg">{testimonial.author}</p>
                  <p className="text-red-600 font-bold">{testimonial.case}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-900">HOW WE WIN YOUR CASE</h2>
            <div className="w-32 h-2 bg-red-600 mx-auto mb-4"></div>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto font-bold">
              Our proven process for maximum compensation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "FREE CONSULTATION", desc: "Call us 24/7 for a free case evaluation" },
              { step: "2", title: "INVESTIGATION", desc: "We gather evidence and build your case" },
              { step: "3", title: "NEGOTIATION", desc: "We fight for maximum settlement" },
              { step: "4", title: "TRIAL IF NEEDED", desc: "We're ready to take your case to court" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-800 to-red-600 text-white text-4xl font-black flex items-center justify-center mx-auto mb-6 shadow-xl">
                  {item.step}
                </div>
                <h3 className="text-xl font-black mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-900">COMMON QUESTIONS</h2>
            <div className="w-32 h-2 bg-red-600 mx-auto"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "How much does it cost to hire Victory Legal?",
                a: "NOTHING upfront. We work on contingency, which means we only get paid if we win your case. If we don't win, you don't pay us anything. This allows everyone to afford top-quality legal representation."
              },
              {
                q: "How much is my case worth?",
                a: "Every case is different. The value depends on your injuries, medical bills, lost wages, and pain and suffering. Call us for a free consultation and we'll evaluate your case and fight for maximum compensation."
              },
              {
                q: "How long do I have to file a claim?",
                a: "Time limits vary by state and case type, but they're strict. Don't wait - call us immediately. The sooner we start, the stronger your case will be. Evidence disappears and witnesses forget, so act now."
              },
              {
                q: "What if the insurance company already made me an offer?",
                a: "DON'T accept it without talking to us first! Insurance companies always lowball initial offers. We've increased settlements by 10x or more. Call us before you sign anything."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-8 border-l-4 border-blue-800 shadow-md">
                <h3 className="text-2xl font-black mb-3 text-blue-900">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed text-lg">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-red-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-black mb-6">DON'T WAIT. CALL NOW.</h2>
          <p className="text-3xl mb-10 font-bold">
            FREE CONSULTATION • NO FEES UNLESS WE WIN
          </p>
          <a href="tel:5559462273" className="inline-block bg-red-600 text-white px-16 py-6 font-black hover:bg-red-700 transition text-3xl shadow-2xl">
            (555) WIN-CASE
          </a>
        </div>
      </section>
    </div>
  );
}
