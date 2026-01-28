import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1920&q=80"
            alt="Artist workspace"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-orange-500">CREATE</span>
            <br />
            <span className="text-white">INSPIRE</span>
            <br />
            <span className="text-orange-500">TRANSFORM</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Bringing visions to life through art, design, and creativity
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portfolio" className="bg-orange-500 text-black px-8 py-4 font-bold hover:bg-orange-600 transition">
              VIEW PORTFOLIO
            </Link>
            <Link href="/contact" className="border-2 border-orange-500 text-orange-500 px-8 py-4 font-bold hover:bg-orange-500 hover:text-black transition">
              GET IN TOUCH
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Featured Work Grid */}
      <section className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">FEATURED <span className="text-orange-500">WORK</span></h2>
            <p className="text-gray-400 text-lg">A selection of my recent projects</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "Abstract Art", category: "Digital Painting" },
              { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "Portrait Series", category: "Photography" },
              { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "Urban Landscapes", category: "Mixed Media" },
              { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "Color Studies", category: "Acrylic" },
              { img: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&q=80", title: "Nature Collection", category: "Watercolor" },
              { img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80", title: "Modern Art", category: "Installation" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden cursor-pointer">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-orange-500 text-sm font-bold mb-1">{work.category}</p>
                    <h3 className="text-white text-2xl font-bold">{work.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/portfolio" className="inline-block border-2 border-orange-500 text-orange-500 px-8 py-3 font-bold hover:bg-orange-500 hover:text-black transition">
              VIEW ALL WORK
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                alt="Artist at work"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border-4 border-orange-500 -m-4"></div>
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6">ABOUT <span className="text-orange-500">ME</span></h2>
              <p className="text-gray-300 text-lg mb-6">
                I'm a passionate artist with over 10 years of experience in creating unique visual experiences. My work spans across multiple mediums including digital art, traditional painting, and mixed media installations.
              </p>
              <p className="text-gray-300 text-lg mb-8">
                Each piece I create tells a story, evokes emotion, and challenges perspectives. I believe art should not just be seen, but experienced.
              </p>
              <Link href="/about" className="inline-block bg-orange-500 text-black px-8 py-3 font-bold hover:bg-orange-600 transition">
                LEARN MORE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">WHAT I <span className="text-orange-500">DO</span></h2>
            <p className="text-gray-400 text-lg">Professional services tailored to your needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🎨", title: "Custom Artwork", desc: "Original pieces created specifically for your space or project" },
              { icon: "📸", title: "Art Direction", desc: "Creative direction and visual strategy for brands and campaigns" },
              { icon: "🖼️", title: "Commissions", desc: "Personalized artwork bringing your vision to life" }
            ].map((service, i) => (
              <div key={i} className="bg-black p-8 border-2 border-zinc-800 hover:border-orange-500 transition group">
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-orange-500 transition">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block border-2 border-orange-500 text-orange-500 px-8 py-3 font-bold hover:bg-orange-500 hover:text-black transition">
              ALL SERVICES
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black border-y border-orange-500/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">10+</div>
              <p className="text-gray-400">Years Experience</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">500+</div>
              <p className="text-gray-400">Projects Completed</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">200+</div>
              <p className="text-gray-400">Happy Clients</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">50+</div>
              <p className="text-gray-400">Awards Won</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-black mb-6">LET'S CREATE SOMETHING AMAZING</h2>
          <p className="text-xl text-black/80 mb-8">Ready to bring your vision to life? Get in touch today.</p>
          <Link href="/contact" className="inline-block bg-black text-orange-500 px-12 py-4 text-lg font-bold hover:bg-zinc-900 transition">
            START A PROJECT
          </Link>
        </div>
      </section>
    </div>
  );
}
