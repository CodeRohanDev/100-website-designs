import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80" alt="Beach" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/70 to-transparent"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">Your Tropical<br /><span className="text-orange-400">Paradise</span></h1>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl">Escape to pristine beaches and endless sunshine</p>
            <Link href="/contact" className="inline-block bg-gradient-to-r from-cyan-500 to-orange-500 text-white px-10 py-4 text-lg font-bold rounded-full hover:shadow-2xl transition">BOOK YOUR ESCAPE</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Welcome to Paradise</h2>
            <div className="w-24 h-2 bg-gradient-to-r from-cyan-500 to-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Experience the perfect blend of luxury and tropical relaxation at Miami's premier beachfront resort</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Beachfront Access", desc: "Direct access to pristine white sand beaches", icon: "🏖️" },
              { title: "Water Sports", desc: "Snorkeling, kayaking, and paddleboarding", icon: "🏄" },
              { title: "Tropical Dining", desc: "Fresh seafood and island-inspired cuisine", icon: "🍹" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-gradient-to-br from-cyan-50 to-orange-50 rounded-2xl hover:shadow-xl transition">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-cyan-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Oceanfront Accommodations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Ocean View Room", price: "$299", img: "photo-1520250497591-112f2f40a3f4" },
              { name: "Beachfront Suite", price: "$499", img: "photo-1571896349842-33c89424de2d" }
            ].map((room, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                <div className="relative h-80">
                  <Image src={`https://images.unsplash.com/${room.img}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-2 text-gray-900">{room.name}</h3>
                  <p className="text-2xl text-cyan-600 font-bold mb-4">From {room.price}/night</p>
                  <Link href="/rooms" className="text-cyan-600 font-bold hover:text-cyan-700">EXPLORE ROOMS →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Resort Activities</h2>
            <div className="w-24 h-2 bg-gradient-to-r from-cyan-500 to-orange-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🏊", title: "Beach Pool" },
              { icon: "🎾", title: "Tennis Courts" },
              { icon: "🧘", title: "Yoga Classes" },
              { icon: "🚤", title: "Boat Tours" }
            ].map((activity, i) => (
              <div key={i} className="text-center p-6 bg-gradient-to-br from-cyan-50 to-orange-50 rounded-xl">
                <div className="text-5xl mb-3">{activity.icon}</div>
                <p className="font-bold text-gray-900">{activity.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-cyan-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Book Your Tropical Getaway</h2>
          <p className="text-2xl mb-10">Special rates for extended stays</p>
          <Link href="/contact" className="inline-block bg-white text-cyan-600 px-12 py-4 text-lg font-bold rounded-full hover:shadow-2xl transition">RESERVE NOW</Link>
        </div>
      </section>
    </div>
  );
}
