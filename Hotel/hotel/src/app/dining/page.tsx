import Link from "next/link";
import Image from "next/image";

export default function Dining() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 flex items-center bg-gradient-to-r from-slate-900 to-slate-700">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl font-bold mb-4">Dining</h1>
                    <p className="text-2xl">Culinary excellence at every meal</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                        <div className="relative h-96">
                            <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="Restaurant" fill className="object-cover" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold mb-4 text-gray-900">Meridian Restaurant</h2>
                            <p className="text-xl text-amber-600 mb-4">⭐ Michelin-Starred</p>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                Experience contemporary American cuisine with French influences. Our award-winning chef creates seasonal menus using the finest local ingredients.
                            </p>
                            <p className="text-gray-700 mb-6"><span className="font-bold">Hours:</span> Dinner 6:00 PM - 11:00 PM</p>
                            <p className="text-gray-700 mb-6"><span className="font-bold">Dress Code:</span> Smart Casual</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                        <div className="relative h-96 lg:order-2">
                            <Image src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80" alt="Bar" fill className="object-cover" />
                        </div>
                        <div className="lg:order-1">
                            <h2 className="text-4xl font-bold mb-4 text-gray-900">Sky Lounge</h2>
                            <p className="text-xl text-amber-600 mb-4">Rooftop Bar</p>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                Sip handcrafted cocktails while enjoying panoramic views of the Manhattan skyline. Our rooftop bar offers an extensive wine list and premium spirits.
                            </p>
                            <p className="text-gray-700 mb-6"><span className="font-bold">Hours:</span> 5:00 PM - 2:00 AM</p>
                            <p className="text-gray-700 mb-6"><span className="font-bold">Reservations:</span> Recommended</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative h-96">
                            <Image src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800&q=80" alt="Breakfast" fill className="object-cover" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold mb-4 text-gray-900">The Grand Café</h2>
                            <p className="text-xl text-amber-600 mb-4">All-Day Dining</p>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                Start your day with our lavish breakfast buffet or enjoy light fare throughout the day in our elegant café setting.
                            </p>
                            <p className="text-gray-700 mb-6"><span className="font-bold">Hours:</span> 6:30 AM - 10:00 PM</p>
                            <p className="text-gray-700 mb-6"><span className="font-bold">Breakfast Buffet:</span> $45 per person</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
