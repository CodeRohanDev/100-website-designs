import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80" alt="Hotel" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">THE GRAND<br /><span className="text-amber-500">MERIDIAN</span></h1>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl">Where Luxury Meets Timeless Elegance</p>
            <Link href="/contact" className="inline-block bg-amber-600 text-white px-10 py-4 text-lg font-semibold hover:bg-amber-700 transition">BOOK YOUR STAY</Link>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Welcome to Excellence</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience the pinnacle of luxury hospitality at The Grand Meridian, where every detail is crafted to perfection.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Luxury Rooms", desc: "Elegantly appointed suites with stunning city views", icon: "🏨" },
              { title: "Fine Dining", desc: "Michelin-starred restaurant and rooftop bar", icon: "🍽️" },
              { title: "World-Class Spa", desc: "Rejuvenate in our award-winning wellness center", icon: "💆" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 border border-amber-200 hover:shadow-xl transition">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Preview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Exquisite Accommodations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Deluxe Suite", price: "$599", img: "photo-1582719478250-c89cae4dc85b" },
              { name: "Presidential Suite", price: "$1,299", img: "photo-1631049307264-da0ec9d70304" }
            ].map((room, i) => (
              <div key={i} className="bg-white overflow-hidden shadow-lg hover:shadow-2xl transition">
                <div className="relative h-80">
                  <Image src={`https://images.unsplash.com/${room.img}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-2 text-gray-900">{room.name}</h3>
                  <p className="text-2xl text-amber-600 font-bold mb-4">From {room.price}/night</p>
                  <Link href="/rooms" className="text-amber-600 font-semibold hover:text-amber-700">VIEW DETAILS →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">World-Class Amenities</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "💆", title: "Luxury Spa", desc: "Award-winning wellness treatments" },
              { icon: "🏊", title: "Rooftop Pool", desc: "Infinity pool with skyline views" },
              { icon: "💪", title: "Fitness Center", desc: "State-of-the-art equipment" },
              { icon: "🎭", title: "Concierge", desc: "24/7 personalized service" }
            ].map((amenity, i) => (
              <div key={i} className="text-center p-6 border border-amber-200 hover:shadow-lg transition">
                <div className="text-5xl mb-4">{amenity.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{amenity.title}</h3>
                <p className="text-gray-600">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96">
              <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="Dining" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6">Culinary Excellence</h2>
              <div className="w-24 h-1 bg-amber-600 mb-6"></div>
              <p className="text-xl mb-6 leading-relaxed">
                Indulge in Michelin-starred cuisine at our signature restaurant, or enjoy craft cocktails at our rooftop bar with panoramic city views.
              </p>
              <Link href="/dining" className="inline-block bg-amber-600 text-white px-8 py-3 font-semibold hover:bg-amber-700 transition">EXPLORE DINING</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Guest Experiences</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { text: "The Grand Meridian exceeded all expectations. The attention to detail and impeccable service made our anniversary truly unforgettable.", author: "Elizabeth & James M.", rating: "⭐⭐⭐⭐⭐" },
              { text: "From the moment we arrived, we were treated like royalty. The suite was magnificent and the dining experience was world-class.", author: "Sarah T.", rating: "⭐⭐⭐⭐⭐" }
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 border-l-4 border-amber-600 shadow-lg">
                <p className="text-2xl mb-4">{review.rating}</p>
                <p className="text-lg text-gray-700 mb-4 italic">"{review.text}"</p>
                <p className="font-bold text-amber-600">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Prime Manhattan Location</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Situated in the heart of New York City, steps from iconic landmarks, world-class shopping, and Broadway theaters.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Central Park", distance: "5 min walk" },
              { name: "Times Square", distance: "10 min walk" },
              { name: "Broadway", distance: "8 min walk" },
              { name: "Fifth Avenue", distance: "3 min walk" }
            ].map((location, i) => (
              <div key={i} className="text-center p-6 border border-amber-200">
                <p className="text-xl font-bold mb-2 text-gray-900">{location.name}</p>
                <p className="text-amber-600 font-semibold">{location.distance}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Reserve Your Luxury Experience</h2>
          <p className="text-2xl mb-10">Exclusive rates available for direct bookings</p>
          <Link href="/contact" className="inline-block bg-white text-amber-600 px-12 py-4 text-lg font-bold hover:bg-gray-100 transition">BOOK NOW</Link>
        </div>
      </section>
    </div>
  );
}
