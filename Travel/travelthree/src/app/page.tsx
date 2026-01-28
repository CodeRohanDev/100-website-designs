import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
          alt="Nature"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-emerald-900/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-block bg-lime-400 text-emerald-900 px-6 py-2 rounded-full mb-6 font-bold">
              🌿 100% Carbon Neutral
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">
              Travel<br />
              <span className="text-lime-400">Responsibly</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed">
              Experience the world's most beautiful destinations while protecting the planet. Sustainable, eco-friendly travel that makes a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/tours" className="bg-lime-400 text-emerald-900 px-10 py-4 font-bold hover:bg-lime-500 transition text-center">
                EXPLORE ECO TOURS
              </Link>
              <Link href="/about" className="border-2 border-white text-white px-10 py-4 font-bold hover:bg-white hover:text-emerald-900 transition text-center">
                OUR MISSION
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-emerald-900">Our Environmental Impact</h2>
            <p className="text-xl text-gray-600">Making a real difference through sustainable tourism</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: "🌳", number: "50,000+", label: "Trees Planted" },
              { icon: "♻️", number: "100%", label: "Carbon Neutral" },
              { icon: "🌊", number: "25+", label: "Ocean Cleanups" },
              { icon: "🐾", number: "15", label: "Wildlife Projects" }
            ].map((stat, i) => (
              <div key={i} className="bg-emerald-50 p-8 rounded-lg">
                <div className="text-6xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold text-emerald-700 mb-2">{stat.number}</div>
                <div className="text-gray-700 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eco Destinations */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-emerald-900">Sustainable Destinations</h2>
            <p className="text-xl text-gray-600">Pristine natural wonders protected for generations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80", title: "Costa Rica Rainforest", desc: "Biodiversity conservation" },
              { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Norwegian Fjords", desc: "Renewable energy tours" },
              { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "New Zealand", desc: "Zero-waste adventures" }
            ].map((dest, i) => (
              <div key={i} className="group relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl">
                <Image
                  src={dest.img}
                  alt={dest.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 via-emerald-900/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                    <p className="text-lime-300 font-semibold">{dest.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We're Different */}
      <section className="py-24 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-lime-400">How We're Different</h2>
            <p className="text-xl text-gray-300">Sustainable tourism done right</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🌱", title: "Carbon Offset", desc: "Every trip plants 10 trees and offsets all carbon emissions" },
              { icon: "🏘️", title: "Local Communities", desc: "70% of profits go directly to local communities" },
              { icon: "♻️", title: "Zero Waste", desc: "Plastic-free tours with reusable supplies provided" }
            ].map((item, i) => (
              <div key={i} className="bg-emerald-800 p-8 rounded-lg">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-lime-400">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eco Tours */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-emerald-900">Featured Eco Tours</h2>
            <p className="text-xl text-gray-600">Sustainable adventures that give back</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80", title: "Costa Rica Eco Adventure", days: "10 Days", impact: "Plants 100 trees" },
              { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Norwegian Fjords Green Tour", days: "8 Days", impact: "100% renewable energy" },
              { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "New Zealand Zero Waste", days: "14 Days", impact: "Plastic-free journey" },
              { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "Kenya Wildlife Conservation", days: "12 Days", impact: "Supports 5 wildlife projects" }
            ].map((tour, i) => (
              <div key={i} className="bg-stone-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <div className="relative h-64">
                  <Image
                    src={tour.img}
                    alt={tour.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-lime-400 text-emerald-900 px-4 py-2 rounded-full font-bold">
                    🌿 Eco-Certified
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-emerald-900">{tour.title}</h3>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600">⏱️ {tour.days}</span>
                    <span className="text-lime-600 font-bold">🌱 {tour.impact}</span>
                  </div>
                  <Link href="/contact" className="block w-full bg-emerald-700 text-white px-8 py-3 font-bold hover:bg-emerald-800 transition text-center">
                    BOOK ECO TOUR
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-emerald-900">Traveler Stories</h2>
            <p className="text-xl text-gray-600">Experiences that changed perspectives</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Rachel Green", text: "Knowing my trip helped plant trees and support local communities made it even more meaningful." },
              { name: "David Park", text: "EcoVoyage showed me how travel can be a force for good. Incredible experience!" },
              { name: "Maria Santos", text: "Finally, a travel company that truly cares about the planet. Will book again!" }
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-lime-500 text-3xl mb-4">🌿🌿🌿🌿🌿</div>
                <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                <p className="font-bold text-emerald-900">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-emerald-700 to-lime-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-white mb-6">Travel With Purpose</h2>
          <p className="text-xl text-emerald-100 mb-12">
            Join us in protecting the planet, one journey at a time
          </p>
          <Link href="/contact" className="inline-block bg-white text-emerald-900 px-12 py-4 font-bold hover:bg-gray-100 transition">
            START YOUR ECO JOURNEY
          </Link>
        </div>
      </section>
    </div>
  );
}
