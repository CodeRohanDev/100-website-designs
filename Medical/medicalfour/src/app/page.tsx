import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80" alt="Sports" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 to-teal-900/60"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">Get Back in<br /><span className="text-teal-400">The Game</span></h1>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl">Expert orthopedic care for athletes and active individuals</p>
            <Link href="/contact" className="inline-block bg-teal-500 text-white px-12 py-4 text-lg font-bold rounded hover:bg-teal-600 transition shadow-2xl">SCHEDULE CONSULTATION</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Why Choose ActiveLife</h2>
            <div className="w-24 h-2 bg-teal-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Leading orthopedic specialists dedicated to getting you back to peak performance</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Sports Medicine Experts", desc: "Board-certified orthopedic surgeons specializing in sports injuries", icon: "⚽" },
              { title: "Advanced Treatment", desc: "Latest minimally invasive techniques and regenerative medicine", icon: "🔬" },
              { title: "Rapid Recovery", desc: "Comprehensive rehabilitation programs for faster return to activity", icon: "💪" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg shadow-lg hover:shadow-xl transition border-t-4 border-teal-500">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Our Specialties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🦴", title: "Joint Replacement", desc: "Hip, knee, shoulder surgery" },
              { icon: "🏃", title: "Sports Injuries", desc: "ACL, meniscus, rotator cuff" },
              { icon: "🤕", title: "Fracture Care", desc: "Trauma & emergency treatment" },
              { icon: "🦵", title: "Spine Care", desc: "Back & neck pain management" },
              { icon: "✋", title: "Hand & Wrist", desc: "Carpal tunnel, arthritis" },
              { icon: "🦶", title: "Foot & Ankle", desc: "Achilles, plantar fasciitis" },
              { icon: "💉", title: "Regenerative Medicine", desc: "PRP, stem cell therapy" },
              { icon: "🏋️", title: "Physical Therapy", desc: "Rehabilitation programs" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition text-center border-l-4 border-teal-500">
                <div className="text-5xl mb-3">{service.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block bg-teal-600 text-white px-10 py-3 font-bold rounded hover:bg-teal-700 transition">VIEW ALL SERVICES</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80" alt="Treatment" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">Advanced Orthopedic Care</h2>
              <div className="w-24 h-2 bg-teal-500 mb-6"></div>
              <p className="text-xl mb-6 text-gray-600 leading-relaxed">
                Our team utilizes the latest minimally invasive surgical techniques, regenerative medicine, and evidence-based rehabilitation protocols to help you recover faster and return to the activities you love.
              </p>
              <Link href="/about" className="inline-block bg-blue-900 text-white px-8 py-3 font-bold rounded hover:bg-blue-800 transition">LEARN MORE</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-900 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Get Moving Again?</h2>
          <p className="text-2xl mb-10">Schedule a consultation with our orthopedic specialists</p>
          <Link href="/contact" className="inline-block bg-white text-blue-900 px-12 py-4 text-lg font-bold rounded hover:bg-gray-100 transition shadow-2xl">BOOK APPOINTMENT</Link>
        </div>
      </section>
    </div>
  );
}
