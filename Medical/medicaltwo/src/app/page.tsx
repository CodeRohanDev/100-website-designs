import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=1920&q=80" alt="Cardiology" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 to-red-900/60"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-8xl">❤️</span>
              <h1 className="text-6xl md:text-7xl font-bold">Your Heart<br /><span className="text-red-500">Our Priority</span></h1>
            </div>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl">Advanced cardiovascular care from leading cardiologists</p>
            <Link href="/contact" className="inline-block bg-red-600 text-white px-12 py-4 text-lg font-bold rounded-full hover:bg-red-700 transition shadow-2xl">SCHEDULE CONSULTATION</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Leading Cardiology Center</h2>
            <div className="w-24 h-2 bg-red-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">State-of-the-art cardiac care with the latest technology and treatments</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Expert Cardiologists", desc: "Board-certified specialists in cardiovascular medicine", icon: "👨‍⚕️" },
              { title: "Advanced Technology", desc: "Latest diagnostic and treatment equipment", icon: "🏥" },
              { title: "Comprehensive Care", desc: "From prevention to advanced interventions", icon: "❤️" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-gradient-to-br from-red-50 to-blue-50 rounded-xl shadow-lg hover:shadow-2xl transition border-t-4 border-red-600">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Cardiac Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🫀", title: "Cardiac Imaging", desc: "Echocardiography, CT, MRI" },
              { icon: "📊", title: "Stress Testing", desc: "Exercise and pharmacological" },
              { icon: "💓", title: "Arrhythmia Care", desc: "Pacemakers, ablation therapy" },
              { icon: "🩺", title: "Heart Failure", desc: "Advanced management programs" },
              { icon: "🔬", title: "Preventive Care", desc: "Risk assessment & screening" },
              { icon: "⚡", title: "Interventional", desc: "Angioplasty, stent placement" },
              { icon: "🏃", title: "Cardiac Rehab", desc: "Recovery & wellness programs" },
              { icon: "🚨", title: "Emergency Care", desc: "24/7 cardiac emergency services" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition text-center border-l-4 border-red-600">
                <div className="text-5xl mb-3">{service.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block bg-red-600 text-white px-10 py-3 font-bold rounded-full hover:bg-red-700 transition">VIEW ALL SERVICES</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80" alt="Technology" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">Advanced Cardiac Technology</h2>
              <div className="w-24 h-2 bg-red-600 mb-6"></div>
              <p className="text-xl mb-6 text-gray-600 leading-relaxed">
                Our center features the latest in cardiac imaging, diagnostic equipment, and minimally invasive treatment technologies to provide the most accurate diagnoses and effective treatments.
              </p>
              <Link href="/about" className="inline-block bg-blue-900 text-white px-8 py-3 font-bold rounded-full hover:bg-blue-800 transition">LEARN MORE</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-red-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Protect Your Heart Health</h2>
          <p className="text-2xl mb-10">Schedule a cardiac consultation with our specialists</p>
          <Link href="/contact" className="inline-block bg-white text-red-600 px-12 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition shadow-2xl">BOOK CONSULTATION</Link>
        </div>
      </section>
    </div>
  );
}
