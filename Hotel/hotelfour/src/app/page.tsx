import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80" alt="Desert" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 to-transparent"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">DESERT<br /><span className="text-amber-400">MIRAGE</span></h1>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl">Where Wellness Meets Desert Serenity</p>
            <Link href="/contact" className="inline-block bg-amber-500 text-orange-900 px-12 py-4 text-lg font-bold rounded-full hover:bg-amber-400 transition shadow-2xl">BOOK YOUR RETREAT</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Desert Wellness Sanctuary</h2>
            <div className="w-24 h-2 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Immerse yourself in Southwestern luxury with world-class spa treatments, desert landscapes, and holistic wellness</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Award-Winning Spa", desc: "Signature treatments inspired by desert botanicals", icon: "💆" },
              { title: "Yoga & Meditation", desc: "Daily classes with stunning desert views", icon: "🧘" },
              { title: "Farm-to-Table", desc: "Organic cuisine from local Arizona farms", icon: "🌿" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition border-t-4 border-amber-500">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Desert Accommodations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Desert View Room", price: "$349", img: "photo-1590490360182-c33d57733427" },
              { name: "Cactus Garden Suite", price: "$549", img: "photo-1578683010236-d716f9a3f461" }
            ].map((room, i) => (
              <div key={i} className="bg-amber-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                <div className="relative h-80">
                  <Image src={`https://images.unsplash.com/${room.img}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-2 text-gray-900">{room.name}</h3>
                  <p className="text-2xl text-amber-600 font-bold mb-4">From {room.price}/night</p>
                  <Link href="/rooms" className="text-orange-700 font-bold hover:text-orange-800">VIEW ROOMS →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-orange-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Wellness Activities</h2>
            <div className="w-24 h-2 bg-amber-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🧘", title: "Yoga" },
              { icon: "💆", title: "Spa Treatments" },
              { icon: "🏊", title: "Pool Therapy" },
              { icon: "🚴", title: "Desert Biking" },
              { icon: "🥾", title: "Hiking Trails" },
              { icon: "🌅", title: "Sunrise Meditation" },
              { icon: "🎨", title: "Art Classes" },
              { icon: "🍵", title: "Tea Ceremonies" }
            ].map((activity, i) => (
              <div key={i} className="text-center p-6 bg-orange-800 rounded-lg hover:bg-orange-700 transition">
                <div className="text-5xl mb-3">{activity.icon}</div>
                <p className="font-bold">{activity.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="Dining" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">Nourish Your Body</h2>
              <div className="w-24 h-2 bg-amber-500 mb-6"></div>
              <p className="text-xl mb-6 text-gray-600 leading-relaxed">
                Experience farm-to-table dining featuring organic ingredients from local Arizona farms. Our wellness-focused menus support your journey to health.
              </p>
              <Link href="/dining" className="inline-block bg-orange-700 text-white px-8 py-3 font-bold rounded-full hover:bg-orange-800 transition">EXPLORE DINING</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Guest Testimonials</h2>
            <div className="w-24 h-2 bg-amber-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { text: "The most transformative wellness experience of my life. The spa treatments were incredible and the desert setting brought such peace to my soul.", author: "Amanda R.", rating: "⭐⭐⭐⭐⭐" },
              { text: "From sunrise yoga to evening meditation, every moment was designed for relaxation. The staff's attention to wellness detail was extraordinary.", author: "David & Maria L.", rating: "⭐⭐⭐⭐⭐" }
            ].map((review, i) => (
              <div key={i} className="bg-amber-50 p-8 rounded-xl shadow-lg border-l-4 border-amber-500">
                <p className="text-2xl mb-4">{review.rating}</p>
                <p className="text-lg text-gray-700 mb-4 italic">"{review.text}"</p>
                <p className="font-bold text-orange-700">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-orange-700 to-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Begin Your Wellness Journey</h2>
          <p className="text-2xl mb-10">Special wellness packages available</p>
          <Link href="/contact" className="inline-block bg-white text-orange-700 px-12 py-4 text-lg font-bold rounded-full hover:shadow-2xl transition">BOOK NOW</Link>
        </div>
      </section>
    </div>
  );
}
