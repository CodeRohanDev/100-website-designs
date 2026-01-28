import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1920&q=80" alt="Skin Care" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-orange-900/60"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">Healthy Skin,<br /><span className="text-emerald-400">Beautiful You</span></h1>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl">Advanced dermatology and aesthetic treatments for radiant skin</p>
            <Link href="/contact" className="inline-block bg-gradient-to-r from-emerald-500 to-orange-500 text-white px-12 py-4 text-lg font-bold rounded-full hover:shadow-2xl transition">BOOK CONSULTATION</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Expert Dermatology Care</h2>
            <div className="w-24 h-2 bg-gradient-to-r from-emerald-500 to-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Board-certified dermatologists providing medical and cosmetic skin care</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Medical Dermatology", desc: "Treatment for skin conditions and diseases", icon: "🩺" },
              { title: "Cosmetic Procedures", desc: "Anti-aging and aesthetic treatments", icon: "✨" },
              { title: "Advanced Technology", desc: "Latest laser and skincare innovations", icon: "🔬" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-gradient-to-br from-emerald-50 to-orange-50 rounded-xl shadow-lg hover:shadow-xl transition">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🔍", title: "Skin Cancer Screening", desc: "Early detection & treatment" },
              { icon: "💉", title: "Botox & Fillers", desc: "Anti-aging injectables" },
              { icon: "⚡", title: "Laser Treatments", desc: "Hair removal, resurfacing" },
              { icon: "🌟", title: "Chemical Peels", desc: "Skin rejuvenation" },
              { icon: "💎", title: "Microneedling", desc: "Collagen induction therapy" },
              { icon: "🎯", title: "Acne Treatment", desc: "Medical & cosmetic solutions" },
              { icon: "🧴", title: "Medical-Grade Skincare", desc: "Professional products" },
              { icon: "🔬", title: "Mole Removal", desc: "Safe surgical procedures" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition text-center">
                <div className="text-5xl mb-3">{service.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block bg-gradient-to-r from-emerald-600 to-orange-600 text-white px-10 py-3 font-bold rounded-full hover:shadow-xl transition">VIEW ALL SERVICES</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80" alt="Treatment" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">Transform Your Skin</h2>
              <div className="w-24 h-2 bg-gradient-to-r from-emerald-500 to-orange-500 mb-6"></div>
              <p className="text-xl mb-6 text-gray-600 leading-relaxed">
                Our board-certified dermatologists combine medical expertise with aesthetic artistry to help you achieve healthy, radiant skin. From treating skin conditions to enhancing your natural beauty, we're here for you.
              </p>
              <Link href="/about" className="inline-block bg-emerald-600 text-white px-8 py-3 font-bold rounded-full hover:bg-emerald-700 transition">LEARN MORE</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-emerald-600 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready for Radiant Skin?</h2>
          <p className="text-2xl mb-10">Schedule your dermatology consultation today</p>
          <Link href="/contact" className="inline-block bg-white text-emerald-600 px-12 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition shadow-2xl">BOOK NOW</Link>
        </div>
      </section>
    </div>
  );
}
