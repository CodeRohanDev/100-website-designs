import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Vibrant Gradient */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <h1 className="text-7xl md:text-9xl font-black mb-6 text-white drop-shadow-2xl">
            COLOR<br />
            <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
              EXPLOSION
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-white font-bold mb-8 drop-shadow-lg">
            🎨 Vibrant Art That Pops Off The Canvas 🌈
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portfolio" className="bg-white text-purple-600 px-10 py-5 rounded-full text-xl font-black hover:scale-110 transition transform shadow-2xl">
              SEE MY WORK
            </Link>
            <Link href="/contact" className="bg-gradient-to-r from-yellow-400 to-pink-500 text-white px-10 py-5 rounded-full text-xl font-black hover:scale-110 transition transform shadow-2xl">
              LET'S COLLAB
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work - Colorful Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-black mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              FEATURED WORK
            </h2>
            <p className="text-2xl text-gray-600 font-bold">✨ My Latest Colorful Creations ✨</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "Rainbow Dreams", gradient: "from-red-500 to-yellow-500" },
              { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "Neon Nights", gradient: "from-purple-500 to-pink-500" },
              { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "Sunset Vibes", gradient: "from-orange-500 to-red-500" },
              { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "Ocean Waves", gradient: "from-blue-500 to-cyan-500" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${work.gradient} opacity-0 group-hover:opacity-80 transition duration-300`}>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-4xl font-black">{work.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview - Split with Gradient */}
      <section className="py-20 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-6xl font-black mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                ABOUT ME
              </h2>
              <p className="text-xl text-gray-700 font-semibold mb-6">
                Hey! I'm a color-obsessed artist who believes life is too short for boring art. 🎨
              </p>
              <p className="text-lg text-gray-600 mb-8">
                I create vibrant, energetic pieces that make people smile and spaces come alive. My work is all about bold colors, playful compositions, and pure joy.
              </p>
              <Link href="/about" className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-black hover:scale-105 transition transform">
                LEARN MORE
              </Link>
            </div>
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                alt="Artist"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services - Colorful Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-black mb-4 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              WHAT I DO
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Custom Art", desc: "Unique pieces bursting with color", emoji: "🎨", gradient: "from-red-500 to-orange-500" },
              { title: "Murals", desc: "Large-scale colorful installations", emoji: "🖌️", gradient: "from-purple-500 to-pink-500" },
              { title: "Digital Art", desc: "Vibrant digital creations", emoji: "💻", gradient: "from-blue-500 to-cyan-500" }
            ].map((service, i) => (
              <div key={i} className={`bg-gradient-to-br ${service.gradient} p-8 rounded-3xl shadow-2xl text-white hover:scale-105 transition transform`}>
                <div className="text-6xl mb-4">{service.emoji}</div>
                <h3 className="text-3xl font-black mb-4">{service.title}</h3>
                <p className="text-lg font-semibold">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Bold Gradient */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-black text-white mb-6">READY TO ADD COLOR?</h2>
          <p className="text-2xl text-white font-bold mb-8">Let's create something vibrant together! 🌈</p>
          <Link href="/contact" className="inline-block bg-white text-purple-600 px-12 py-5 rounded-full text-xl font-black hover:scale-110 transition transform shadow-2xl">
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </div>
  );
}
