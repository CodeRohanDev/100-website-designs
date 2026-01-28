import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80" alt="City" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 to-gray-950/40"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">SKYLINE<br /><span className="text-blue-500">METROPOLITAN</span></h1>
            <p className="text-2xl md:text-3xl mb-10">Modern Luxury in the Heart of Chicago</p>
            <Link href="/contact" className="inline-block bg-blue-500 text-white px-12 py-4 text-lg font-bold rounded hover:bg-blue-600 transition">BOOK NOW</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">Urban Excellence</h2>
            <div className="w-24 h-1 bg-blue-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">Experience contemporary design, cutting-edge technology, and unparalleled service in downtown Chicago</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Skyline Views", desc: "Floor-to-ceiling windows with city panoramas", icon: "🏙️" },
              { title: "Smart Rooms", desc: "Voice-controlled technology in every suite", icon: "🤖" },
              { title: "Rooftop Bar", desc: "360° views from our signature lounge", icon: "🍸" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-gray-800 rounded-lg hover:bg-gray-700 transition border-t-2 border-blue-500">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-white">Contemporary Rooms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "City View Room", price: "$399", img: "photo-1582719478250-c89cae4dc85b" },
              { name: "Skyline Suite", price: "$699", img: "photo-1631049307264-da0ec9d70304" }
            ].map((room, i) => (
              <div key={i} className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl hover:shadow-blue-500/50 transition">
                <div className="relative h-80">
                  <Image src={`https://images.unsplash.com/${room.img}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-2 text-white">{room.name}</h3>
                  <p className="text-2xl text-blue-400 font-bold mb-4">From {room.price}/night</p>
                  <Link href="/rooms" className="text-blue-400 font-bold hover:text-blue-300">EXPLORE ROOMS →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">Premium Amenities</h2>
            <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🏊", title: "Rooftop Pool" },
              { icon: "💪", title: "Fitness Center" },
              { icon: "🍽️", title: "Fine Dining" },
              { icon: "🎯", title: "Business Center" }
            ].map((amenity, i) => (
              <div key={i} className="text-center p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                <div className="text-5xl mb-3">{amenity.icon}</div>
                <p className="font-bold text-white">{amenity.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Experience Urban Luxury</h2>
          <p className="text-2xl mb-10">Book direct for exclusive rates</p>
          <Link href="/contact" className="inline-block bg-white text-blue-600 px-12 py-4 text-lg font-bold rounded hover:bg-gray-100 transition">RESERVE NOW</Link>
        </div>
      </section>
    </div>
  );
}
