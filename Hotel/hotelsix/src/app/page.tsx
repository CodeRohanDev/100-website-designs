import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80" alt="Historic Hotel" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/90 to-red-950/40"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white text-center">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">THE HERITAGE<br /><span className="text-amber-400">MANOR</span></h1>
            <p className="text-2xl md:text-3xl mb-10">Timeless Elegance Since 1892</p>
            <Link href="/contact" className="inline-block bg-amber-500 text-red-950 px-12 py-4 text-lg font-bold rounded hover:bg-amber-400 transition">RESERVE YOUR STAY</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Historic Luxury</h2>
            <div className="w-24 h-2 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Experience the grandeur of Boston's gilded age in our meticulously restored 19th-century mansion</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Historic Architecture", desc: "Original Victorian details and period furnishings", icon: "🏛️" },
              { title: "Fine Dining", desc: "Award-winning restaurant in our grand ballroom", icon: "🍷" },
              { title: "Personalized Service", desc: "White-glove hospitality and attention to detail", icon: "🎩" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-amber-50 rounded-lg shadow-lg hover:shadow-xl transition border-t-4 border-amber-500">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Elegant Accommodations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Heritage Room", price: "$449", img: "photo-1590490360182-c33d57733427" },
              { name: "Victorian Suite", price: "$799", img: "photo-1582719478250-c89cae4dc85b" }
            ].map((room, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition border-2 border-amber-200">
                <div className="relative h-80">
                  <Image src={`https://images.unsplash.com/${room.img}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-2 text-gray-900">{room.name}</h3>
                  <p className="text-2xl text-amber-600 font-bold mb-4">From {room.price}/night</p>
                  <Link href="/rooms" className="text-red-800 font-bold hover:text-red-900">VIEW ROOMS →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Classic Amenities</h2>
            <div className="w-24 h-2 bg-amber-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "📚", title: "Library Lounge" },
              { icon: "🎹", title: "Piano Bar" },
              { icon: "☕", title: "Tea Room" },
              { icon: "🎭", title: "Theater District" }
            ].map((amenity, i) => (
              <div key={i} className="text-center p-6 bg-amber-50 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-5xl mb-3">{amenity.icon}</div>
                <p className="font-bold text-gray-900">{amenity.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-950 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Experience Historic Boston</h2>
          <p className="text-2xl mb-10">Where history meets luxury</p>
          <Link href="/contact" className="inline-block bg-amber-500 text-red-950 px-12 py-4 text-lg font-bold rounded hover:bg-amber-400 transition">BOOK YOUR STAY</Link>
        </div>
      </section>
    </div>
  );
}
