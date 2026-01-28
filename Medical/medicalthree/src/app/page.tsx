import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-orange-300">
        <Image src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80" alt="Kids" fill className="object-cover opacity-30" priority />
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white text-center">
            <div className="flex justify-center gap-4 mb-6 text-6xl">
              <span>🌟</span><span>🎈</span><span>🌈</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold mb-6">Where Kids<br /><span className="text-yellow-300">Come First</span></h1>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl mx-auto">Compassionate pediatric care in a fun, friendly environment</p>
            <Link href="/contact" className="inline-block bg-white text-purple-600 px-12 py-4 text-lg font-bold rounded-full hover:bg-yellow-100 transition shadow-2xl">SCHEDULE VISIT</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Why Parents Choose Us</h2>
            <div className="w-24 h-2 bg-gradient-to-r from-purple-500 to-orange-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Making healthcare fun and stress-free for kids and parents</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Kid-Friendly Environment", desc: "Colorful, welcoming spaces designed for children", icon: "🎨" },
              { title: "Experienced Pediatricians", desc: "Board-certified doctors who love kids", icon: "👨‍⚕️" },
              { title: "Gentle Care", desc: "Patient, compassionate approach to treatment", icon: "💝" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-gradient-to-br from-purple-50 to-orange-50 rounded-3xl shadow-lg hover:shadow-xl transition">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-purple-100 to-orange-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "👶", title: "Well-Child Visits", desc: "Regular checkups & growth monitoring" },
              { icon: "💉", title: "Vaccinations", desc: "Complete immunization schedule" },
              { icon: "🤒", title: "Sick Visits", desc: "Same-day appointments available" },
              { icon: "🩺", title: "Physical Exams", desc: "School & sports physicals" },
              { icon: "🧪", title: "Lab Services", desc: "On-site testing for quick results" },
              { icon: "🌡️", title: "Urgent Care", desc: "Walk-in care for minor illnesses" },
              { icon: "🧠", title: "Developmental Screening", desc: "Monitoring milestones" },
              { icon: "🎯", title: "Behavioral Health", desc: "ADHD & anxiety support" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition text-center">
                <div className="text-5xl mb-3">{service.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block bg-gradient-to-r from-purple-600 to-orange-500 text-white px-10 py-3 font-bold rounded-full hover:shadow-xl transition">VIEW ALL SERVICES</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80" alt="Happy Kids" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">Making Doctor Visits Fun!</h2>
              <div className="w-24 h-2 bg-gradient-to-r from-purple-500 to-orange-400 mb-6"></div>
              <p className="text-xl mb-6 text-gray-600 leading-relaxed">
                Our colorful, child-friendly office features play areas, toys, and friendly staff who make every visit a positive experience. We believe healthcare should never be scary!
              </p>
              <Link href="/about" className="inline-block bg-purple-600 text-white px-8 py-3 font-bold rounded-full hover:bg-purple-700 transition">LEARN MORE</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-purple-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-4 mb-6 text-5xl">
            <span>🎈</span><span>🌟</span><span>🎨</span>
          </div>
          <h2 className="text-5xl font-bold mb-6">Ready to Join Our Family?</h2>
          <p className="text-2xl mb-10">Schedule your child's appointment today</p>
          <Link href="/contact" className="inline-block bg-white text-purple-600 px-12 py-4 text-lg font-bold rounded-full hover:bg-yellow-100 transition shadow-2xl">BOOK APPOINTMENT</Link>
        </div>
      </section>
    </div>
  );
}
