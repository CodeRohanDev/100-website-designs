import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-blue-600 font-light mb-4 tracking-widest">WELCOME TO MY WORLD</p>
            <h1 className="text-6xl md:text-7xl font-light mb-6 text-gray-900">
              Minimalist<br />
              <span className="text-blue-600">Art & Design</span>
            </h1>
            <p className="text-xl text-gray-600 font-light mb-8 leading-relaxed">
              Creating clean, elegant artwork that speaks through simplicity and sophistication.
            </p>
            <div className="flex gap-4">
              <Link href="/portfolio" className="bg-blue-600 text-white px-8 py-4 hover:bg-blue-700 transition font-light">
                View Portfolio
              </Link>
              <Link href="/contact" className="border-2 border-blue-600 text-blue-600 px-8 py-4 hover:bg-blue-50 transition font-light">
                Get in Touch
              </Link>
            </div>
          </div>
          <div className="relative h-[600px]">
            <Image
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80"
              alt="Artist workspace"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <p className="text-blue-600 font-light mb-4 tracking-widest">PORTFOLIO</p>
            <h2 className="text-5xl font-light text-gray-900">Featured Work</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "Minimal Abstract", category: "Digital Art" },
              { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "Clean Lines", category: "Photography" },
              { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "Urban Simplicity", category: "Mixed Media" },
              { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "Color Study", category: "Painting" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-[4/3] overflow-hidden">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <p className="text-blue-400 text-sm font-light mb-2">{work.category}</p>
                    <h3 className="text-white text-3xl font-light">{work.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link href="/portfolio" className="inline-block border-2 border-blue-600 text-blue-600 px-8 py-4 hover:bg-blue-50 transition font-light">
              View All Work
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 font-light mb-4 tracking-widest">ABOUT ME</p>
              <h2 className="text-5xl font-light text-gray-900 mb-8">Creating Through<br />Simplicity</h2>
              <p className="text-gray-600 font-light text-lg mb-6 leading-relaxed">
                I believe in the power of minimalism - where less is more, and every element serves a purpose. My work focuses on clean lines, thoughtful composition, and timeless elegance.
              </p>
              <p className="text-gray-600 font-light text-lg mb-8 leading-relaxed">
                With over a decade of experience, I've developed a unique approach that combines modern aesthetics with classical principles.
              </p>
              <Link href="/about" className="inline-block bg-blue-600 text-white px-8 py-4 hover:bg-blue-700 transition font-light">
                Learn More
              </Link>
            </div>
            <div className="relative h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                alt="About"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <p className="text-blue-600 font-light mb-4 tracking-widest">SERVICES</p>
            <h2 className="text-5xl font-light text-gray-900">What I Offer</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Custom Artwork", desc: "Original pieces tailored to your vision and space" },
              { title: "Art Direction", desc: "Creative guidance for brands and projects" },
              { title: "Commissions", desc: "Personalized artwork for collectors" }
            ].map((service, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 bg-blue-600 mx-auto mb-6"></div>
                <h3 className="text-2xl font-light mb-4 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-light text-white mb-8">Let's Create Together</h2>
          <p className="text-xl text-blue-100 font-light mb-12">Ready to start your next project?</p>
          <Link href="/contact" className="inline-block bg-white text-blue-600 px-12 py-4 hover:bg-gray-100 transition font-light">
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}
