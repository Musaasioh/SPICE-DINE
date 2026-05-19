import { Link } from "react-router";
import { MessageCircle, FileText, UtensilsCrossed, Users, Award, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 z-10"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Gourmet catering event"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Delicious Moments, Professionally Served
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Event catering and private chef services in Nairobi and beyond
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/254793858923"
              className="bg-[#25d366] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#20bd5a] transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={24} />
              Chat via WhatsApp
            </a>
            <Link
              to="/contact"
              className="bg-[#d4af37] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#c29d2f] transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <FileText size={24} />
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Why Choose Spice & Dine?</h2>
            <p className="text-gray-600 text-lg">Excellence in every detail</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Professional Excellence</h3>
              <p className="text-gray-600">Trained culinary expertise with attention to every detail</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4">
                <UtensilsCrossed className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Fresh Ingredients</h3>
              <p className="text-gray-600">Locally sourced, quality ingredients for authentic flavors</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Timely Service</h3>
              <p className="text-gray-600">Punctual, reliable service for all your events</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Our Core Services</h2>
            <p className="text-gray-600 text-lg">Tailored culinary experiences for every occasion</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1709757632810-0331e140a4d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Event catering setup"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-2xl font-semibold mb-3 text-[#1b4332]">Event Catering</h3>
                <p className="text-gray-600 mb-4">
                  From intimate gatherings to grand celebrations, we bring exceptional cuisine to your special events.
                </p>
                <Link
                  to="/services"
                  className="text-[#2d6a4f] font-semibold hover:text-[#d4af37] transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1759521296047-89338c8e083d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Private chef service"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-2xl font-semibold mb-3 text-[#1b4332]">Private Chef Experience</h3>
                <p className="text-gray-600 mb-4">
                  Personalized dining in the comfort of your home with customized menus for your preferences.
                </p>
                <Link
                  to="/services"
                  className="text-[#2d6a4f] font-semibold hover:text-[#d4af37] transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1680342648571-b95876a6c24d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Meal prep service"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-2xl font-semibold mb-3 text-[#1b4332]">Meal Prep</h3>
                <p className="text-gray-600 mb-4">
                  Healthy, delicious meals prepared weekly for busy professionals and families.
                </p>
                <Link
                  to="/services"
                  className="text-[#2d6a4f] font-semibold hover:text-[#d4af37] transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 bg-[#f1faee]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-6">Meet Chef Nelson</h2>
              <p className="text-gray-700 mb-4 text-lg">
                With over a decade of culinary experience, Chef Nelson has transformed countless events and homes with exceptional cuisine. Specializing in fusion African and international dishes, Nelson brings passion, creativity, and professionalism to every plate.
              </p>
              <p className="text-gray-700 mb-6 text-lg">
                From corporate events to intimate family dinners, every meal is crafted with care and precision.
              </p>
              <Link
                to="/about"
                className="inline-block bg-[#2d6a4f] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1b4332] transition-colors"
              >
                Read Full Story
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1759521296013-559479e2a891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Chef Nelson portrait"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Our Work</h2>
            <p className="text-gray-600 text-lg">A glimpse into our culinary creations</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square overflow-hidden rounded-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1665332561290-cc6757172890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500"
                alt="Gallery item"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765584830370-085bddbf863f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500"
                alt="Gallery item"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1773314863076-835e0bdbe3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500"
                alt="Gallery item"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1594999945795-e570338fdd12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500"
                alt="Gallery item"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              to="/gallery"
              className="inline-block bg-[#d4af37] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#c29d2f] transition-colors"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">What Clients Say</h2>
            <p className="text-gray-600 text-lg">Trusted by Nairobi's finest</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-[#d4af37]">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Chef Nelson made our corporate event unforgettable! The food was exceptional and the service was impeccable. Highly recommended for any professional event."
              </p>
              <p className="font-semibold text-[#1b4332]">— Sarah K., Event Manager</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-[#d4af37]">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-4 italic">
                "We hired Nelson for our wedding and it was the best decision. The attention to detail and delicious fusion dishes made our day perfect!"
              </p>
              <p className="font-semibold text-[#1b4332]">— David & Jane M.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-[#d4af37]">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The private chef experience was amazing! Nelson created a custom menu that exceeded all expectations. Will definitely book again."
              </p>
              <p className="font-semibold text-[#1b4332]">— Patricia N.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1b4332] to-[#2d6a4f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Create Something Delicious?</h2>
          <p className="text-xl mb-8 text-gray-200">
            Let's make your next event unforgettable with exceptional cuisine
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/254793858923"
              className="bg-[#25d366] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#20bd5a] transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={24} />
              Chat via WhatsApp
            </a>
            <Link
              to="/contact"
              className="bg-[#d4af37] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#c29d2f] transition-all shadow-lg"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
