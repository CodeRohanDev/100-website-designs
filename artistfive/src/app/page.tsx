import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section - Futuristic */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-black to-pink-900/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <div className="mb-8">
            <div className="inline-block border-2 border-cyan-500 px-6 py-2 text-cyan-400 font-bold tracking-widest mb-6">
              DIGITAL ARTIST
            </div>
          </div>
          <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
              FUTURE
            </span>
            <br />
            <span className="text-white">IS NOW</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 font-bold mb-8 tracking-wide">
            CREATING TOMORROW'S ART TODAY
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portfolio" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-10 py-5 font-black hover:shadow-lg hover:shadow-cyan-500/50 transition uppercase tracking-wide">
              View Work
            </Link>
            <Link href="/contact" className="border-2 border-pink-500 text-pink-500 px-10 py-5 font-black hover:bg-pink-500 hover:text-black transition uppercase tracking-wide">
              Hire Me
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work - Neon Grid */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
              FEATURED WORK
            </h2>
            <p className="text-xl text-gray-400 uppercase tracking-widest">Latest Creations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "NEON DREAMS", category: "3D ART" },
              { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "CYBER CITY", category: "DIGITAL" },
              { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "TECH NOIR", category: "CONCEPT" },
              { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "FUTURE VISION", category: "ABSTRACT" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-[4/3] overflow-hidden border-2 border-cyan-500/30 hover:border-pink-500 transition">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <p className="text-cyan-400 text-sm font-bold mb-2 tracking-widest">{work.category}</p>
                    <h3 className="text-white text-4xl font-black tracking-tight">{work.title}</h3>
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-black border-y-2 border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block border-2 border-pink-500 px-4 py-1 text-pink-500 font-bold tracking-widest mb-6 text-sm">
                ABOUT ME
              </div>
              <h2 className="text-6xl font-black mb-6 text-white">
                DIGITAL<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                  VISIONARY
                </span>
              </h2>
              <p className="text-xl text-gray-400 mb-6 leading-relaxed">
                I create futuristic digital art that explores the intersection of technology, humanity, and imagination.
              </p>
              <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                Specializing in 3D art, digital painting, and concept design for the next generation.
              </p>
              <Link href="/about" className="inline-block bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-8 py-4 font-black hover:shadow-lg hover:shadow-cyan-500/50 transition uppercase tracking-wide">
                Learn More
              </Link>
            </div>
            <div className="relative h-[500px] border-2 border-pink-500/30">
              <Image
                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                alt="Artist"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services - Tech Cards */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400">
              SERVICES
            </h2>
            <p className="text-xl text-gray-400 uppercase tracking-widest">What I Offer</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "3D ART", desc: "Cutting-edge 3D modeling and rendering", icon: "🎮" },
              { title: "DIGITAL PAINTING", desc: "Futuristic digital illustrations", icon: "🖥️" },
              { title: "CONCEPT DESIGN", desc: "Visionary concept art for projects", icon: "🚀" }
            ].map((service, i) => (
              <div key={i} className="border-2 border-cyan-500/30 p-8 bg-gradient-to-br from-gray-900 to-black hover:border-pink-500 transition group">
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="text-3xl font-black mb-4 text-cyan-400 group-hover:text-pink-500 transition uppercase tracking-tight">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
                <div className="mt-6 w-12 h-1 bg-gradient-to-r from-cyan-500 to-pink-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-black border-y-2 border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "PROJECTS" },
              { number: "50+", label: "CLIENTS" },
              { number: "8+", label: "YEARS" },
              { number: "100%", label: "DIGITAL" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-bold tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-cyan-900 to-pink-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-black text-white mb-6 uppercase tracking-tight">READY TO CREATE?</h2>
          <p className="text-2xl text-gray-300 font-bold mb-8 tracking-wide">LET'S BUILD THE FUTURE TOGETHER</p>
          <Link href="/contact" className="inline-block bg-white text-black px-12 py-5 text-xl font-black hover:shadow-lg hover:shadow-white/50 transition uppercase tracking-wide">
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}
