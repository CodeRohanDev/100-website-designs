import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=1920&q=80" alt="Mountain" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/60 via-transparent to-emerald-950/80"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white text-center">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">ALPINE SUMMIT<br /><span className="text-amber-400">LODGE</span></h1>
            <p className="text-2xl md:text-3xl mb-10">Where Mountains Meet Luxury</p>
            <Link href="/contact" className="inline-block bg-amber-600 text-white px-12 py-4 text-lg font-bold rounded hover:bg-amber-700 transition shadow-2xl">BOOK YOUR ESCAPE</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Mountain Luxury Awaits</h2>
            <div className="w-24 h-2 bg-amber-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Nestled in the heart of Aspen, experience world-class skiing, rustic elegance, and breathtaking alpine views</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Ski-In/Ski-Out", desc: "Direct access to Aspen's premier slopes", icon: "⛷️" },
              { title: "Mountain Spa", desc: "Rejuvenate after a day on the slopes", icon: "🧖" },
              { title: "Alpine Dining", desc: "Farm-to-table cuisine with mountain views", icon: "🍷" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-2xl transition border-t-4 border-amber-600">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16">Luxury Mountain Lodging</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Mountain View Suite", price: "$449", img: "photo-1566665797739-1674de7a421a" },
              { name: "Alpine Chalet", price: "$899", img: "photo-1629140727571-9b5c6f6267b4" }
            ].map((room, i) => (
              <div key={i} className="bg-stone-50 rounded-lg overflow-hidden shadow-2xl hover:shadow-amber-600/50 transition">
                <div className="relative h-80">
                  <Image src={`https://images.unsplash.com/${room.img}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-2 text-gray-900">{room.name}</h3>
                  <p className="text-2xl text-amber-600 font-bold mb-4">From {room.price}/night</p>
                  <Link href="/rooms" className="text-emerald-700 font-bold hover:text-emerald-800">EXPLORE LODGING →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Winter Activities</h2>
            <div className="w-24 h-2 bg-amber-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "⛷️", title: "Skiing" },
              { icon: "🏂", title: "Snowboarding" },
              { icon: "🎿", title: "Cross Country" },
              { icon: "🛷", title: "Sledding" },
              { icon: "🧗", title: "Ice Climbing" },
              { icon: "🚠", title: "Gondola Rides" },
              { icon: "🔥", title: "Fire Pits" },
              { icon: "🎄", title: "Winter Trails" }
            ].map((activity, i) => (
              <div key={i} className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition">
                <div className="text-5xl mb-3">{activity.icon}</div>
                <p className="font-bold text-gray-900">{activity.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80" alt="Dining" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">Fireside Dining</h2>
              <div className="w-24 h-2 bg-amber-600 mb-6"></div>
              <p className="text-xl mb-6 text-gray-600 leading-relaxed">
                Savor locally-sourced cuisine in our rustic lodge restaurant, featuring floor-to-ceiling windows with panoramic mountain views and cozy fireplaces.
              </p>
              <Link href="/dining" className="inline-block bg-emerald-700 text-white px-8 py-3 font-bold rounded hover:bg-emerald-800 transition">VIEW MENUS</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Guest Reviews</h2>
            <div className="w-24 h-2 bg-amber-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { text: "The perfect mountain getaway! Ski-in/ski-out access was incredible, and the lodge had such a cozy, luxurious feel. We'll be back every winter!", author: "Michael & Lisa R.", rating: "⭐⭐⭐⭐⭐" },
              { text: "Absolutely stunning views and impeccable service. The spa was heavenly after a long day on the slopes. Best ski vacation we've ever had!", author: "Jennifer K.", rating: "⭐⭐⭐⭐⭐" }
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-amber-600">
                <p className="text-2xl mb-4">{review.rating}</p>
                <p className="text-lg text-gray-700 mb-4 italic">"{review.text}"</p>
                <p className="font-bold text-emerald-700">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Book Your Mountain Retreat</h2>
          <p className="text-2xl mb-10">Early season specials available now</p>
          <Link href="/contact" className="inline-block bg-amber-600 text-white px-12 py-4 text-lg font-bold rounded hover:bg-amber-700 transition shadow-2xl">RESERVE TODAY</Link>
        </div>
      </section>
    </div>
  );
}
