import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80"
          alt="Ocean"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-blue-950/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">
            Sail the<br />
            <span className="text-cyan-400">Seven Seas</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-3xl mx-auto">
            Experience the ultimate luxury cruise vacation. Discover exotic destinations, world-class dining, and unparalleled service aboard our magnificent vessels.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tours" className="bg-cyan-500 text-blue-950 px-10 py-4 font-bold hover:bg-cyan-600 transition text-center">
              EXPLORE CRUISES
            </Link>
            <Link href="/destinations" className="border-2 border-white text-white px-10 py-4 font-bold hover:bg-white hover:text-blue-950 transition text-center">
              VIEW DESTINATIONS
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Cruises */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-blue-950">Featured Cruises</h2>
            <p className="text-xl text-gray-600">Luxury voyages to extraordinary destinations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", title: "Caribbean Paradise", nights: "7 Nights", from: "$2,999" },
              { img: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80", title: "Mediterranean Splendor", nights: "10 Nights", from: "$4,499" },
              { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Northern Lights", nights: "12 Nights", from: "$5,999" }
            ].map((cruise, i) => (
              <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-lg shadow-xl">
                <Image
                  src={cruise.img}
                  alt={cruise.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{cruise.title}</h3>
                    <p className="text-cyan-300 font-semibold mb-2">⚓ {cruise.nights}</p>
                    <p className="text-white text-xl">From {cruise.from}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-r from-blue-950 to-cyan-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-cyan-400">The Ocean Odyssey Experience</h2>
            <p className="text-xl text-gray-300">Luxury redefined at sea</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "🚢", title: "Modern Fleet", desc: "State-of-the-art luxury vessels" },
              { icon: "🍽️", title: "Gourmet Dining", desc: "Michelin-star chefs onboard" },
              { icon: "🎭", title: "Entertainment", desc: "World-class shows and activities" },
              { icon: "🛏️", title: "Luxury Suites", desc: "Spacious ocean-view accommodations" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-cyan-400">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-blue-950">Explore the World</h2>
            <p className="text-xl text-gray-600">Discover breathtaking destinations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", title: "Caribbean Islands", ports: "15 Ports" },
              { img: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80", title: "Mediterranean Coast", ports: "20 Ports" },
              { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Northern Europe", ports: "12 Ports" },
              { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "Asian Wonders", ports: "18 Ports" }
            ].map((dest, i) => (
              <div key={i} className="relative h-80 overflow-hidden rounded-lg shadow-xl group">
                <Image
                  src={dest.img}
                  alt={dest.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                    <p className="text-cyan-300 font-semibold">⚓ {dest.ports}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-blue-950">Onboard Amenities</h2>
            <p className="text-xl text-gray-600">Everything you need for the perfect voyage</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🏊", title: "Infinity Pools" },
              { icon: "💆", title: "Luxury Spa" },
              { icon: "🎰", title: "Casino" },
              { icon: "🎪", title: "Theater" },
              { icon: "🏋️", title: "Fitness Center" },
              { icon: "🍷", title: "Wine Bar" },
              { icon: "🎨", title: "Art Gallery" },
              { icon: "👶", title: "Kids Club" }
            ].map((amenity, i) => (
              <div key={i} className="text-center p-6 bg-slate-50 rounded-lg">
                <div className="text-5xl mb-3">{amenity.icon}</div>
                <h3 className="text-lg font-bold text-blue-950">{amenity.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-blue-950">Guest Reviews</h2>
            <p className="text-xl text-gray-600">What our passengers say</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Elizabeth & Robert", text: "The most luxurious cruise experience we've ever had. Every detail was perfect!" },
              { name: "The Anderson Family", text: "From the gourmet dining to the entertainment, everything exceeded our expectations." },
              { name: "Margaret Thompson", text: "Ocean Odyssey made our anniversary unforgettable. We'll definitely sail again!" }
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-cyan-500 text-3xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                <p className="font-bold text-blue-950">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-cyan-500 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-white mb-6">Ready to Set Sail?</h2>
          <p className="text-xl text-blue-100 mb-12">
            Book your luxury cruise adventure today
          </p>
          <Link href="/contact" className="inline-block bg-white text-blue-950 px-12 py-4 font-bold hover:bg-gray-100 transition">
            BOOK NOW
          </Link>
        </div>
      </section>
    </div>
  );
}
