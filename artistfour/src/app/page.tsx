import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50">
      {/* Hero Section - Vintage Style */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-amber-100 to-amber-50">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #78350f 2px, #78350f 4px)' }}></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="border-8 border-double border-amber-800 p-12 bg-amber-50/90">
            <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 text-amber-900">
              Vintage Arts
            </h1>
            <div className="w-32 h-1 bg-amber-800 mx-auto mb-6"></div>
            <p className="text-2xl md:text-3xl text-amber-800 font-serif italic mb-8">
              "Timeless Beauty, Classic Elegance"
            </p>
            <p className="text-lg text-amber-700 font-serif mb-8">
              Discover art that captures the essence of bygone eras with a modern touch
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/portfolio" className="bg-amber-800 text-amber-50 px-10 py-4 font-serif hover:bg-amber-900 transition border-2 border-amber-900">
                View Portfolio
              </Link>
              <Link href="/contact" className="bg-transparent border-2 border-amber-800 text-amber-800 px-10 py-4 font-serif hover:bg-amber-800 hover:text-amber-50 transition">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-4 text-amber-900">Featured Collection</h2>
            <div className="w-24 h-1 bg-amber-800 mx-auto mb-4"></div>
            <p className="text-xl text-amber-700 font-serif italic">A selection of timeless pieces</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "Golden Era", year: "2024" },
              { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "Nostalgic Memories", year: "2024" },
              { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "Classic Portrait", year: "2023" },
              { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "Vintage Still Life", year: "2023" }
            ].map((work, i) => (
              <div key={i} className="group relative">
                <div className="border-8 border-double border-amber-800 p-4 bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={work.img}
                      alt={work.title}
                      fill
                      className="object-cover sepia-[0.3] group-hover:sepia-0 transition duration-700"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <h3 className="text-2xl font-serif font-bold text-amber-900">{work.title}</h3>
                    <p className="text-amber-700 font-serif italic">{work.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-amber-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="border-8 border-double border-amber-800 p-4 bg-white">
              <div className="relative h-[500px]">
                <Image
                  src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                  alt="Artist"
                  fill
                  className="object-cover sepia-[0.3]"
                />
              </div>
            </div>
            <div>
              <h2 className="text-5xl font-serif font-bold mb-6 text-amber-900">About the Artist</h2>
              <div className="w-24 h-1 bg-amber-800 mb-6"></div>
              <p className="text-lg text-amber-800 font-serif mb-6 leading-relaxed">
                Inspired by the masters of the past, I create art that bridges the gap between classical beauty and contemporary expression. Each piece is a tribute to the timeless techniques and aesthetics of bygone eras.
              </p>
              <p className="text-lg text-amber-800 font-serif mb-8 leading-relaxed">
                With over 12 years of experience, I specialize in creating works that evoke nostalgia while remaining relevant to modern sensibilities.
              </p>
              <Link href="/about" className="inline-block bg-amber-800 text-amber-50 px-8 py-3 font-serif hover:bg-amber-900 transition border-2 border-amber-900">
                Read More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-4 text-amber-900">Services Offered</h2>
            <div className="w-24 h-1 bg-amber-800 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Custom Portraits", desc: "Classical portrait paintings with vintage charm", icon: "🎨" },
              { title: "Restoration", desc: "Bringing old artworks back to their former glory", icon: "🖼️" },
              { title: "Commissions", desc: "Personalized vintage-style artwork", icon: "✨" }
            ].map((service, i) => (
              <div key={i} className="border-4 border-amber-800 p-8 bg-amber-50 hover:bg-amber-100 transition">
                <div className="text-5xl mb-4 text-center">{service.icon}</div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-amber-900 text-center">{service.title}</h3>
                <p className="text-amber-700 font-serif text-center">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-amber-900 text-amber-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">"</div>
          <p className="text-2xl font-serif italic mb-6">
            The attention to detail and classical technique is simply remarkable. Each piece feels like a window into the past.
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
          <p className="text-xl font-serif">— Margaret Thompson, Art Collector</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-amber-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="border-8 border-double border-amber-800 p-12 bg-white">
            <h2 className="text-5xl font-serif font-bold text-amber-900 mb-6">Commission a Piece</h2>
            <div className="w-24 h-1 bg-amber-800 mx-auto mb-6"></div>
            <p className="text-xl text-amber-700 font-serif mb-8">
              Let's create something timeless together
            </p>
            <Link href="/contact" className="inline-block bg-amber-800 text-amber-50 px-12 py-4 text-lg font-serif hover:bg-amber-900 transition border-2 border-amber-900">
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
