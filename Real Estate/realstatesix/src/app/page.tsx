import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="relative h-screen flex items-center">
        <Image src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80" alt="Ranch Land" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-950/80 to-amber-900/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <h1 className="text-7xl md:text-9xl font-bold text-white mb-6">Wide Open<br /><span className="text-amber-400">Spaces</span></h1>
          <p className="text-2xl md:text-3xl text-amber-100 mb-10 max-w-3xl">Discover ranches, farms, and rural properties where freedom meets the horizon</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/properties" className="bg-amber-600 text-white px-10 py-4 font-bold hover:bg-amber-700 transition text-lg">
              VIEW PROPERTIES
            </Link>
            <Link href="/contact" className="border-2 border-amber-400 text-amber-400 px-10 py-4 font-bold hover:bg-amber-400 hover:text-amber-950 transition text-lg">
              SCHEDULE VISIT
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-amber-950">Featured Ranches</h2>
            <p className="text-xl text-stone-600">Premium rural properties</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80", title: "Sunset Ridge Ranch", location: "Montana", price: "$4.2M", acres: "850 Acres", type: "Cattle Ranch" },
              { img: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80", title: "Heritage Farm", location: "Kentucky", price: "$2.8M", acres: "420 Acres", type: "Horse Farm" },
              { img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80", title: "Mountain View Estate", location: "Colorado", price: "$5.5M", acres: "1,200 Acres", type: "Hunting Ranch" }
            ].map((prop, i) => (
              <div key={i} className="bg-stone-100 overflow-hidden shadow-xl hover:shadow-2xl transition">
                <div className="relative h-72">
                  <Image src={prop.img} alt={prop.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-amber-950">{prop.title}</h3>
                  <p className="text-amber-700 mb-4">📍 {prop.location}</p>
                  <p className="text-3xl font-bold text-amber-900 mb-4">{prop.price}</p>
                  <div className="flex justify-between text-stone-600 mb-4">
                    <span>🌾 {prop.acres}</span>
                    <span>🏡 {prop.type}</span>
                  </div>
                  <Link href="/properties" className="block w-full bg-amber-600 text-white text-center py-3 font-bold hover:bg-amber-700 transition">
                    VIEW DETAILS
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-amber-950">Property Types</h2>
            <p className="text-xl text-stone-600">Find your perfect rural lifestyle</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80", title: "Cattle Ranches", desc: "Working ranches with grazing land and livestock operations" },
              { img: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80", title: "Horse Farms", desc: "Equestrian estates with stables, arenas, and pastures" },
              { img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80", title: "Hunting Land", desc: "Recreational properties with wildlife and timber" },
              { img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80", title: "Farmland", desc: "Agricultural properties with crop production potential" }
            ].map((type, i) => (
              <div key={i} className="relative h-96 overflow-hidden group">
                <Image src={type.img} alt={type.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-950 via-amber-950/70 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-4xl font-bold mb-2">{type.title}</h3>
                    <p className="text-amber-300">{type.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-amber-950">Property Features</h2>
            <p className="text-xl text-stone-600">What makes these properties special</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🏡", title: "Main House", desc: "Spacious ranch homes" },
              { icon: "🚜", title: "Barns & Sheds", desc: "Equipment storage" },
              { icon: "💧", title: "Water Rights", desc: "Ponds, wells, creeks" },
              { icon: "🌲", title: "Timber", desc: "Wooded acreage" },
              { icon: "🐄", title: "Livestock", desc: "Cattle, horses, more" },
              { icon: "🌾", title: "Pastures", desc: "Fenced grazing land" },
              { icon: "🦌", title: "Wildlife", desc: "Hunting opportunities" },
              { icon: "🛣️", title: "Road Access", desc: "Paved or maintained" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6 bg-stone-100 hover:bg-stone-200 transition">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-amber-950">{feature.title}</h3>
                <p className="text-stone-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-amber-950">Prime Regions</h2>
            <p className="text-xl text-stone-600">Properties across America's heartland</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { region: "Montana", properties: "45 Ranches", avgAcres: "1,200 Acres" },
              { region: "Texas", properties: "62 Ranches", avgAcres: "850 Acres" },
              { region: "Wyoming", properties: "38 Ranches", avgAcres: "1,500 Acres" },
              { region: "Colorado", properties: "41 Ranches", avgAcres: "950 Acres" },
              { region: "Kentucky", properties: "29 Farms", avgAcres: "420 Acres" },
              { region: "Tennessee", properties: "33 Farms", avgAcres: "380 Acres" }
            ].map((region, i) => (
              <div key={i} className="bg-white p-8 shadow-lg hover:shadow-xl transition">
                <h3 className="text-2xl font-bold mb-3 text-amber-950">{region.region}</h3>
                <p className="text-stone-600 mb-2">🏡 {region.properties}</p>
                <p className="text-amber-700 font-semibold">📏 Avg {region.avgAcres}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-amber-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4">Why Ranch & Land</h2>
            <p className="text-xl text-amber-200">Your rural real estate experts</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🤠", title: "Rural Expertise", desc: "30+ years specializing in ranches, farms, and rural properties" },
              { icon: "🗺️", title: "Land Knowledge", desc: "Deep understanding of water rights, mineral rights, and land use" },
              { icon: "🤝", title: "Personal Service", desc: "We know country living because we live it ourselves" },
              { icon: "💰", title: "Fair Pricing", desc: "Honest valuations based on comparable sales and land quality" },
              { icon: "📋", title: "Full Support", desc: "Help with financing, surveys, inspections, and closing" },
              { icon: "🌟", title: "Proven Results", desc: "Successfully matched buyers with their dream properties since 1994" }
            ].map((item, i) => (
              <div key={i} className="bg-amber-800 p-8 hover:bg-amber-700 transition">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-amber-100">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "250+", label: "Properties Listed" },
              { number: "30+", label: "Years Experience" },
              { number: "500K+", label: "Acres Sold" },
              { number: "1,000+", label: "Happy Landowners" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-6xl font-bold text-amber-700 mb-2">{stat.number}</div>
                <div className="text-stone-600 font-semibold text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-amber-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-bold text-white mb-6">Find Your Land</h2>
          <p className="text-xl text-amber-100 mb-12">Start your journey to country living today</p>
          <Link href="/properties" className="inline-block bg-white text-amber-900 px-12 py-4 font-bold hover:bg-amber-50 transition text-lg">
            BROWSE PROPERTIES
          </Link>
        </div>
      </section>
    </div>
  );
}
