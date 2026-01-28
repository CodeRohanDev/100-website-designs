import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-screen flex items-center">
        <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80" alt="Beach" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/60 to-teal-600/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-7xl md:text-9xl font-bold text-white mb-6">Paradise<br /><span className="text-coral-400">Awaits</span></h1>
          <p className="text-2xl md:text-3xl text-white mb-10 max-w-3xl mx-auto">Discover luxury beachfront vacation rentals where every day feels like a dream</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/properties" className="bg-coral-500 text-white px-10 py-4 rounded-full font-bold hover:bg-coral-600 transition text-lg shadow-lg">
              FIND YOUR RETREAT
            </Link>
            <Link href="/contact" className="border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-teal-600 transition text-lg">
              BOOK NOW
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-teal-800">Featured Retreats</h2>
            <p className="text-xl text-gray-600">Handpicked beachfront properties</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80", title: "Sunset Villa", location: "Malibu Beach", price: "$850/night", beds: "4 Beds", guests: "8 Guests" },
              { img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80", title: "Ocean Breeze", location: "Miami Beach", price: "$650/night", beds: "3 Beds", guests: "6 Guests" },
              { img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", title: "Paradise Cove", location: "Hawaii", price: "$1,200/night", beds: "5 Beds", guests: "10 Guests" }
            ].map((prop, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition group">
                <div className="relative h-72 overflow-hidden">
                  <Image src={prop.img} alt={prop.title} fill className="object-cover group-hover:scale-110 transition duration-700" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-teal-800">{prop.title}</h3>
                  <p className="text-coral-500 mb-4">🏖️ {prop.location}</p>
                  <p className="text-3xl font-bold text-teal-600 mb-4">{prop.price}</p>
                  <div className="flex justify-between text-gray-600 mb-4">
                    <span>🛏️ {prop.beds}</span>
                    <span>👥 {prop.guests}</span>
                  </div>
                  <Link href="/properties" className="block w-full bg-coral-500 text-white text-center py-3 rounded-full font-bold hover:bg-coral-600 transition">
                    VIEW DETAILS
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-teal-800">Beach Destinations</h2>
            <p className="text-xl text-gray-600">Explore our coastal locations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", title: "California Coast", properties: "25 Properties" },
              { img: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80", title: "Florida Keys", properties: "18 Properties" },
              { img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", title: "Hawaiian Islands", properties: "15 Properties" },
              { img: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80", title: "Caribbean", properties: "22 Properties" }
            ].map((dest, i) => (
              <div key={i} className="relative h-96 overflow-hidden rounded-3xl group">
                <Image src={dest.img} alt={dest.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900 via-teal-900/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-4xl font-bold mb-2">{dest.title}</h3>
                    <p className="text-coral-400 text-xl">{dest.properties}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-24 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-teal-800">Luxury Amenities</h2>
            <p className="text-xl text-gray-600">Everything for your perfect vacation</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🏊", title: "Private Pool", desc: "Infinity edge pools" },
              { icon: "🌊", title: "Beach Access", desc: "Direct to the sand" },
              { icon: "🍳", title: "Gourmet Kitchen", desc: "Fully equipped" },
              { icon: "🛏️", title: "Luxury Beds", desc: "Premium linens" },
              { icon: "🌴", title: "Outdoor Deck", desc: "Ocean view patios" },
              { icon: "🎬", title: "Entertainment", desc: "Smart TVs & WiFi" },
              { icon: "🧘", title: "Yoga Space", desc: "Meditation areas" },
              { icon: "🚗", title: "Free Parking", desc: "Private garage" }
            ].map((amenity, i) => (
              <div key={i} className="text-center p-6 bg-white rounded-3xl shadow-lg hover:shadow-xl transition">
                <div className="text-6xl mb-4">{amenity.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-teal-800">{amenity.title}</h3>
                <p className="text-gray-600 text-sm">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-24 bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4">Beach Activities</h2>
            <p className="text-xl text-teal-100">Make the most of your coastal getaway</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🏄", title: "Water Sports", desc: "Surfing, paddleboarding, kayaking, and jet skiing available" },
              { icon: "🐠", title: "Snorkeling", desc: "Explore vibrant coral reefs and marine life" },
              { icon: "⛵", title: "Sailing", desc: "Sunset cruises and private yacht charters" },
              { icon: "🎣", title: "Fishing", desc: "Deep sea fishing trips and pier fishing" },
              { icon: "🌅", title: "Beach Yoga", desc: "Morning yoga sessions on the sand" },
              { icon: "🍹", title: "Beach Bars", desc: "Tropical cocktails and fresh seafood" }
            ].map((activity, i) => (
              <div key={i} className="bg-teal-700 p-8 rounded-3xl hover:bg-teal-800 transition">
                <div className="text-6xl mb-4">{activity.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{activity.title}</h3>
                <p className="text-teal-100">{activity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-teal-800">Why Coastal Retreats</h2>
            <p className="text-xl text-gray-600">Your trusted vacation rental partner</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "⭐", title: "5-Star Properties", desc: "Only the finest beachfront homes and villas" },
              { icon: "🔑", title: "Easy Booking", desc: "Simple online reservation with instant confirmation" },
              { icon: "💰", title: "Best Rates", desc: "Competitive pricing with no hidden fees" },
              { icon: "🛡️", title: "Secure & Safe", desc: "Verified properties with 24/7 support" },
              { icon: "🧹", title: "Spotless Clean", desc: "Professional cleaning before every stay" },
              { icon: "📞", title: "Concierge Service", desc: "Local recommendations and assistance" }
            ].map((item, i) => (
              <div key={i} className="text-center p-8 bg-gradient-to-b from-teal-50 to-white rounded-3xl shadow-lg">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-teal-800">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-teal-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { number: "80+", label: "Beach Properties" },
              { number: "10K+", label: "Happy Guests" },
              { number: "4.9★", label: "Average Rating" },
              { number: "15+", label: "Destinations" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-6xl font-bold mb-2">{stat.number}</div>
                <div className="text-teal-100 font-semibold text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-teal-800">Guest Reviews</h2>
            <p className="text-xl text-gray-600">What our guests are saying</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah M.", review: "Absolutely stunning property! The ocean views were breathtaking and the house had everything we needed.", rating: "⭐⭐⭐⭐⭐" },
              { name: "James T.", review: "Best vacation rental experience ever. The location was perfect and the amenities were top-notch.", rating: "⭐⭐⭐⭐⭐" },
              { name: "Emily R.", review: "Our family had an amazing time. The beach access was incredible and the house was spotless.", rating: "⭐⭐⭐⭐⭐" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-gradient-to-b from-teal-50 to-white p-8 rounded-3xl shadow-lg">
                <div className="text-2xl mb-4">{testimonial.rating}</div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.review}"</p>
                <p className="font-bold text-teal-800">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-coral-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-bold text-white mb-6">Book Your Beach Escape</h2>
          <p className="text-xl text-white mb-12">Start planning your dream vacation today</p>
          <Link href="/properties" className="inline-block bg-white text-coral-500 px-12 py-4 rounded-full font-bold hover:bg-gray-100 transition text-lg shadow-lg">
            BROWSE PROPERTIES
          </Link>
        </div>
      </section>
    </div>
  );
}
