import { Heart, Target, Users, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1b4332]/90 to-[#2d6a4f]/80 z-10"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1653614709975-3349e27775bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Elegant dining setup"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 whitespace-pre-line">
            The Story Behind{"\n"}
            <span className="text-[#d4af37] text-5xl md:text-7xl mt-2 block">Spice & Dine</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Where culinary passion meets unforgettable dining experiences
          </p>
        </div>
      </section>

      {/* Chef Nelson Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759521296047-89338c8e083d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Chef Nelson in professional kitchen"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Meet Chef Nelson</h2>
              <p className="text-[#d4af37] font-medium text-xl mb-6 italic border-l-4 border-[#d4af37] pl-4">
                "Every dish that leaves my kitchen carries a part of me—my passion, my growth, and my commitment to excellence."
              </p>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  My name is Nelson Odhiambo, the chef behind Spice and Dine. Cooking has been part of my life for as long as I can remember. Some of my earliest memories were shaped in the kitchen watching, learning, tasting, and slowly discovering that food has a powerful way of bringing people together. What began as simple curiosity in childhood has grown into a lifelong passion.
                </p>
                <p>
                  Over the years, that passion has become my purpose. Cooking is more than a skill to me it’s my way of expressing creativity, care, and connection. Every dish I prepare tells a story and reflects the journey I’ve taken to refine my craft.
                </p>
                <p>
                  At Spice and Dine, I embrace versatility. My cooking style is not limited to one tradition I explore and create across different cuisines, blending flavors, techniques, and inspirations to deliver unique and memorable meals. Whether it’s a comforting classic or a bold new creation, I approach every plate with the same dedication and attention to detail.
                </p>
                <p>
                  I believe food is not just about taste it’s about the experience, the emotion, and the memories it creates. Every dish that leaves my kitchen carries a part of me my passion, my growth, and my commitment to excellence. Being a chef isn’t just what I do it’s who I am.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-[#f1faee]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">The Heart of Our Kitchen</h2>
            <p className="text-gray-600 text-lg">The core values that flavor everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Passion for Food</h3>
              <p className="text-gray-600">
                We pour love and creativity into every dish, treating each meal as a work of art that delights the senses.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Quality Excellence</h3>
              <p className="text-gray-600">
                We source only the finest, freshest ingredients and maintain the highest standards in preparation and presentation.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Client-Centered Service</h3>
              <p className="text-gray-600">
                Your satisfaction is our priority. We listen, customize, and deliver experiences that exceed expectations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Consistency & Reliability</h3>
              <p className="text-gray-600">
                From consultation to cleanup, we ensure every detail is executed flawlessly and on time, every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Our Approach</h2>
            <p className="text-gray-600 text-lg">How we create exceptional experiences</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Consultation & Planning</h3>
              <p className="text-gray-600">
                We begin by understanding your vision, preferences, dietary needs, and event details to create a customized culinary plan.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Menu Design & Preparation</h3>
              <p className="text-gray-600">
                Our team crafts a unique menu and sources premium ingredients, ensuring every element aligns with your expectations.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#1b4332]">Flawless Execution</h3>
              <p className="text-gray-600">
                On event day, we deliver, set up, and serve with professionalism, allowing you to enjoy your occasion stress-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-[#1b4332] to-[#2d6a4f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-[#d4af37] mb-2">12+</div>
              <p className="text-gray-200 text-lg">Years Experience</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#d4af37] mb-2">500+</div>
              <p className="text-gray-200 text-lg">Events Catered</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#d4af37] mb-2">1000+</div>
              <p className="text-gray-200 text-lg">Happy Clients</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#d4af37] mb-2">100%</div>
              <p className="text-gray-200 text-lg">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
