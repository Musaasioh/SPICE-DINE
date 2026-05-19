import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Gallery() {
  const galleryImages = [
    {
      src: "/spice and dine vid.mp4",
      alt: "Spice & Dine highlight video",
      category: "Highlights",
      type: "video"
    },
    {
      src: "https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Elegant catered table setting with gourmet dishes",
      category: "Event Catering"
    },
    {
      src: "https://images.unsplash.com/photo-1773314863076-835e0bdbe3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Elegant table setting with diverse appetizers",
      category: "Event Catering"
    },
    {
      src: "https://images.unsplash.com/photo-1474221379956-afaf88e3d760?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Elegant table decorations with fresh flowers",
      category: "Event Setup"
    },
    {
      src: "https://images.unsplash.com/photo-1665332561290-cc6757172890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Beautifully plated gourmet dishes",
      category: "Private Chef"
    },
    {
      src: "https://images.unsplash.com/photo-1765584830370-085bddbf863f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Fresh grilled meat over open fire",
      category: "BBQ & Grill"
    },
    {
      src: "https://images.unsplash.com/photo-1594999945795-e570338fdd12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Authentic grilled meat on charcoal",
      category: "BBQ & Grill"
    },
    {
      src: "https://images.unsplash.com/photo-1773620494293-e9e075dd48fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Fried chicken with rice and vegetables",
      category: "Meal Prep"
    },
    {
      src: "https://images.unsplash.com/photo-1709757632810-0331e140a4d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Long table set with elegant place settings",
      category: "Event Catering"
    },
    {
      src: "https://images.unsplash.com/photo-1680342648571-b95876a6c24d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Close-up of beautifully plated dish",
      category: "Private Chef"
    },
    {
      src: "https://images.unsplash.com/photo-1653614709975-3349e27775bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Formal dinner table setup",
      category: "Event Setup"
    },
    {
      src: "https://images.unsplash.com/photo-1765991734864-b1572d31ad86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Happy clients enjoying meals",
      category: "Events"
    },
    {
      src: "https://images.unsplash.com/photo-1765584830134-12d879ad13bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      alt: "Smoked meat at street food stall",
      category: "BBQ & Grill"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1b4332]/90 to-[#2d6a4f]/80 z-10"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1627309432090-490a4c6517b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Gallery hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Gallery</h1>
          <p className="text-xl md:text-2xl text-gray-200">
            A visual journey through our culinary creations
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Featured Work</h2>
            <p className="text-gray-600 text-lg">
              Every dish tells a story of passion, precision, and perfection
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden bg-black">
                  {image.type === 'video' ? (
                    <video 
                      src={image.src} 
                      autoPlay 
                      muted 
                      loop 
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <ImageWithFallback
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-sm font-semibold text-[#d4af37] mb-1">{image.category}</p>
                    <p className="text-sm">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-[#f1faee]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Our Specialties</h2>
            <p className="text-gray-600 text-lg">What we do best</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <div className="w-20 h-20 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold">
                🍽️
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Event Catering</h3>
              <p className="text-gray-600">
                Stunning presentations and delicious cuisine for weddings, corporate events, and celebrations
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <div className="w-20 h-20 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold">
                🔥
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">BBQ & Grill</h3>
              <p className="text-gray-600">
                Authentic African BBQ featuring nyama choma, grilled chicken, and flavorful kebabs
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <div className="w-20 h-20 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold">
                👨‍🍳
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Private Dining</h3>
              <p className="text-gray-600">
                Restaurant-quality meals prepared in your home with personalized menus and service
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Highlight */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#f1faee] to-white p-12 rounded-2xl shadow-lg text-center">
            <div className="flex justify-center mb-6">
              <div className="flex text-[#d4af37] text-3xl">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
            <p className="text-2xl text-gray-700 mb-6 italic">
              "The presentation was absolutely stunning and the food was even better. Chef Nelson exceeded all our expectations for our wedding. Every guest was raving about the meal!"
            </p>
            <p className="text-lg font-semibold text-[#1b4332]">— Grace & Michael, Wedding Clients</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1b4332] to-[#2d6a4f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Want Your Event Featured?</h2>
          <p className="text-xl mb-8 text-gray-200">
            Let us create memorable culinary experiences for your special occasions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/254793858923"
              className="bg-[#25d366] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#20bd5a] transition-all shadow-lg"
            >
              Book via WhatsApp
            </a>
            <a
              href="/contact"
              className="bg-[#d4af37] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#c29d2f] transition-all shadow-lg"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
