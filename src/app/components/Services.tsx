import { Link } from "react-router";
import {
  Utensils,
  ChefHat,
  Calendar,
  Flame,
  Building2,
  Sparkles,
  Heart,
  TreePine,
  Egg,
  PartyPopper,
  MessageCircle
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Services() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1b4332]/90 to-[#2d6a4f]/80 z-10"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1474221379956-afaf88e3d760?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Catering services"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 whitespace-pre-line">
            Exquisite Culinary Services{"\n"}
            <span className="text-[#d4af37] text-3xl md:text-5xl mt-2 block">Tailored to Your Taste</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200">
            Tailored culinary solutions for every occasion
          </p>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Core Services</h2>
            <p className="text-gray-600 text-lg">Professional catering and chef services</p>
          </div>

          <div className="space-y-12">
            {/* Event Catering */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gray-50 rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1709757632810-0331e140a4d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Event catering"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center">
                    <Utensils className="text-white" size={24} />
                  </div>
                  <h3 className="text-3xl font-bold text-[#1b4332] flex flex-col">
                    <span>Memorable Event Catering</span>
                    <span className="text-xl text-[#d4af37] mt-1 font-semibold">Wow Your Guests</span>
                  </h3>
                </div>
                <p className="text-gray-700 mb-4 text-lg">
                  Transform your special events with our comprehensive catering services. From intimate gatherings of 10 guests to grand celebrations with 200+, we create memorable dining experiences with custom menus, professional setup, and impeccable service.
                </p>
                <p className="text-gray-700 mb-6">
                  Perfect for: Weddings, Corporate Events, Birthday Parties, Anniversaries, Graduations, and More
                </p>
                <a
                  href="https://wa.me/254793858923"
                  className="inline-flex items-center gap-2 bg-[#d4af37] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#c29d2f] transition-colors"
                >
                  <MessageCircle size={20} />
                  Book Event Catering
                </a>
              </div>
            </div>

            {/* Private Chef Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gray-50 rounded-2xl overflow-hidden shadow-lg">
              <div className="p-8 order-2 md:order-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center">
                    <ChefHat className="text-white" size={24} />
                  </div>
                  <h3 className="text-3xl font-bold text-[#1b4332] flex flex-col">
                    <span>Exclusive Private Chef</span>
                    <span className="text-xl text-[#d4af37] mt-1 font-semibold">Fine Dining at Home</span>
                  </h3>
                </div>
                <p className="text-gray-700 mb-4 text-lg">
                  Enjoy restaurant-quality dining in the comfort of your home. Our private chef service includes menu consultation, grocery shopping, in-home preparation, cooking, plating, and cleanup. A fully personalized culinary journey tailored to your tastes and dietary preferences.
                </p>
                <p className="text-gray-700 mb-6">
                  Perfect for: Date Nights, Family Dinners, Special Occasions, Weekly Meal Service
                </p>
                <a
                  href="https://wa.me/254793858923"
                  className="inline-flex items-center gap-2 bg-[#d4af37] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#c29d2f] transition-colors"
                >
                  <MessageCircle size={20} />
                  Book Private Chef
                </a>
              </div>
              <div className="aspect-[4/3] overflow-hidden order-1 md:order-2">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1759521296047-89338c8e083d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Private chef service"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Meal Prep */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gray-50 rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1680342648571-b95876a6c24d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Meal prep service"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center">
                    <Calendar className="text-white" size={24} />
                  </div>
                  <h3 className="text-3xl font-bold text-[#1b4332] flex flex-col">
                    <span>Weekly Meal Prep</span>
                    <span className="text-xl text-[#d4af37] mt-1 font-semibold">Healthy & Ready</span>
                  </h3>
                </div>
                <p className="text-gray-700 mb-4 text-lg">
                  Say goodbye to daily cooking stress with our meal prep service. We prepare healthy, delicious, portion-controlled meals for the week, packaged and delivered fresh to your door. Customizable menus to fit your nutritional goals and taste preferences.
                </p>
                <p className="text-gray-700 mb-6">
                  Perfect for: Busy Professionals, Fitness Enthusiasts, Families, Health-Conscious Individuals
                </p>
                <a
                  href="https://wa.me/254793858923"
                  className="inline-flex items-center gap-2 bg-[#d4af37] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#c29d2f] transition-colors"
                >
                  <MessageCircle size={20} />
                  Start Meal Prep Plan
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-[#f1faee]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Additional Services</h2>
            <p className="text-gray-600 text-lg">Specialized options for every taste</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* BBQ & Grill */}
            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mb-4">
                <Flame className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-[#1b4332]">BBQ & Grill</h3>
              <p className="text-gray-700 mb-4">
                Authentic African BBQ and grilled specialties featuring nyama choma, grilled chicken, kebabs, and more. Perfect for outdoor events and gatherings.
              </p>
              <div className="aspect-video overflow-hidden rounded-lg mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1765584830370-085bddbf863f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                  alt="BBQ and grill"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Cookouts */}
            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mb-4">
                <Sparkles className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-[#1b4332]">Cookouts</h3>
              <p className="text-gray-700 mb-4">
                Casual outdoor dining experiences with live cooking stations. Interactive and entertaining for guests, featuring fresh ingredients and custom recipes.
              </p>
              <div className="aspect-video overflow-hidden rounded-lg mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1594999945795-e570338fdd12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                  alt="Cookout"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Office Catering */}
            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2d6a4f] rounded-full flex items-center justify-center mb-4">
                <Building2 className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-[#1b4332]">Office Catering</h3>
              <p className="text-gray-700 mb-4">
                Professional corporate catering for meetings, conferences, and office events. On-time delivery, diverse menu options, and accommodations for dietary restrictions.
              </p>
              <div className="aspect-video overflow-hidden rounded-lg mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1773314863076-835e0bdbe3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                  alt="Office catering"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meal Prep Pricing Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f1faee] rounded-3xl shadow-xl overflow-hidden border-2 border-[#1b4332]/10">
            {/* Header */}
            <div className="bg-[#1b4332] text-white p-8 text-center relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-[#d4af37] font-semibold tracking-widest text-sm uppercase mb-2">Professional In-Home</p>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Meal Prep Service & Pricing</h2>
                <p className="text-gray-200 text-lg max-w-2xl mx-auto">
                  Elevate your weekly dining with our customized meal prep solutions.
                </p>
              </div>
            </div>

            <div className="p-8 md:p-12 space-y-12">
              {/* Service Includes */}
              <div>
                <h3 className="text-2xl font-bold text-[#1b4332] mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#2d6a4f] text-white flex items-center justify-center text-sm">✓</span>
                  Our Service Includes
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-lg text-gray-700">
                    <span className="text-[#d4af37] font-bold mt-1">•</span>
                    Professional in-home meal cooking
                  </li>
                  <li className="flex items-start gap-3 text-lg text-gray-700">
                    <span className="text-[#d4af37] font-bold mt-1">•</span>
                    Customized meal prep based on your dietary needs
                  </li>
                  <li className="flex items-start gap-3 text-lg text-gray-700">
                    <span className="text-[#d4af37] font-bold mt-1">•</span>
                    Full clean-up of kitchen and utensils used
                  </li>
                </ul>
              </div>

              {/* Pricing Table */}
              <div>
                <div className="overflow-hidden rounded-2xl border-2 border-[#1b4332]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#1b4332] text-white">
                        <th className="py-4 px-6 font-bold text-lg border-r border-[#2d6a4f]">HOUSEHOLD SIZE</th>
                        <th className="py-4 px-6 font-bold text-lg">WEEKLY FEE (Up to 10 Meals)</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-6 font-semibold text-gray-800 border-r border-gray-200 text-lg">1 - 2 people</td>
                        <td className="py-4 px-6 font-bold text-[#2d6a4f] text-lg">KSh 3,500</td>
                      </tr>
                      <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors bg-gray-50">
                        <td className="py-4 px-6 font-semibold text-gray-800 border-r border-gray-200 text-lg">3 - 4 people</td>
                        <td className="py-4 px-6 font-bold text-[#2d6a4f] text-lg">KSh 4,500</td>
                      </tr>
                      <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-6 font-semibold text-gray-800 border-r border-gray-200 text-lg">5 - 7 people</td>
                        <td className="py-4 px-6 font-bold text-[#2d6a4f] text-lg">KSh 6,000</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors bg-gray-50">
                        <td className="py-4 px-6 font-semibold text-gray-800 border-r border-gray-200 text-lg">8 - 10 people</td>
                        <td className="py-4 px-6 font-bold text-[#2d6a4f] text-lg">KSh 7,500</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-gray-500 mt-3 font-medium uppercase tracking-wide">* Prices are inclusive of transport outside Nairobi.</p>
              </div>

              {/* Monthly Offer */}
              <div className="bg-gradient-to-r from-[#2d6a4f] to-[#1b4332] rounded-2xl p-6 text-white text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-[#d4af37] rounded-full opacity-20 blur-xl"></div>
                <h4 className="text-xl font-bold mb-2 text-[#d4af37]">MONTHLY PACKAGE OFFER</h4>
                <p className="text-lg">Book 4 consecutive weeks and get <span className="font-bold text-xl underline decoration-[#d4af37] decoration-4 underline-offset-4">KSh 500 OFF</span> your total bill!</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Dietary Solutions */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h4 className="text-xl font-bold text-[#1b4332] mb-4 pb-2 border-b-2 border-[#f1faee]">Expanded Dietary Solutions</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-[#2d6a4f]">✓</span>
                      <div><span className="font-bold text-gray-800">Low Spices</span> <span className="text-sm text-gray-500">(Reduced heat flavor)</span></div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#2d6a4f]">✓</span>
                      <div><span className="font-bold text-gray-800">No Heat</span> <span className="text-sm text-gray-500">(Zero chili hot peppers)</span></div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#2d6a4f]">✓</span>
                      <div><span className="font-bold text-gray-800">Low Salt</span> <span className="text-sm text-gray-500">(Minimal seasoning)</span></div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#2d6a4f]">✓</span>
                      <div><span className="font-bold text-gray-800">Low Oil</span> <span className="text-sm text-gray-500">(Baked or grilled)</span></div>
                    </li>
                  </ul>
                </div>

                {/* Lifestyle & Health */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h4 className="text-xl font-bold text-[#1b4332] mb-4 pb-2 border-b-2 border-[#f1faee]">Lifestyle & Health Preferences</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-[#d4af37]">✦</span>
                      <div><span className="font-bold text-gray-800">Gluten-Free</span> <span className="text-sm text-gray-500">(Wheat-free choices)</span></div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#d4af37]">✦</span>
                      <div><span className="font-bold text-gray-800">Dairy-Free</span> <span className="text-sm text-gray-500">(Nut/soy milk subs)</span></div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#d4af37]">✦</span>
                      <div><span className="font-bold text-gray-800">Diabetic Friendly</span> <span className="text-sm text-gray-500">(Low GI carbs)</span></div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#d4af37]">✦</span>
                      <div><span className="font-bold text-gray-800">Kid-Friendly</span> <span className="text-sm text-gray-500">(Blended veggies)</span></div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Holiday Specials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-4">Holiday Specials</h2>
            <p className="text-gray-600 text-lg">Celebrate special occasions with unforgettable flavors</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Valentine's Day */}
            <div className="bg-gradient-to-br from-pink-50 to-red-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-red-100 flex flex-col h-full">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                  <Heart className="text-white" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#1b4332] text-center flex flex-col">
                <span>Romantic Rendezvous</span>
              </h3>
              <p className="text-gray-700 text-center flex-grow mb-6">
                Sweep them off their feet with a seductive custom menu, elegant plating, and an intimate dining experience made just for two.
              </p>
              <a href="https://wa.me/254793858923" className="mt-auto block text-center font-bold text-white bg-red-400 hover:bg-red-500 hover:-translate-y-1 hover:shadow-md transition-all py-3 rounded-full text-sm shadow-sm border-b-4 border-red-500 active:translate-y-0 active:border-b-0">
                Reserve Your Date 🥰
              </a>
            </div>

            {/* Easter */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-yellow-100 flex flex-col h-full">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center">
                  <Egg className="text-white" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#1b4332] text-center flex flex-col">
                <span>Easter Spring Feast</span>
              </h3>
              <p className="text-gray-700 text-center flex-grow mb-6">
                Gather the family for a vibrant spring celebration featuring traditional favorites with a spectacular modern gourmet twist.
              </p>
              <a href="https://wa.me/254793858923" className="mt-auto block text-center font-bold text-white bg-orange-400 hover:bg-orange-500 hover:-translate-y-1 hover:shadow-md transition-all py-3 rounded-full text-sm shadow-sm border-b-4 border-orange-500 active:translate-y-0 active:border-b-0">
                Gather Your Family 🐰
              </a>
            </div>

            {/* Christmas */}
            <div className="bg-gradient-to-br from-green-50 to-red-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-green-100 flex flex-col h-full">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                  <TreePine className="text-white" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#1b4332] text-center flex flex-col">
                <span>Festive Wonderland Dining</span>
              </h3>
              <p className="text-gray-700 text-center flex-grow mb-6">
                Make spirits bright with a decadent holiday menu of roasted meats, seasonal delights, and desserts that capture the magic of the season.
              </p>
              <a href="https://wa.me/254793858923" className="mt-auto block text-center font-bold text-white bg-green-500 hover:bg-green-600 hover:-translate-y-1 hover:shadow-md transition-all py-3 rounded-full text-sm shadow-sm border-b-4 border-green-700 active:translate-y-0 active:border-b-0">
                Book Your Holiday Magic 🎄
              </a>
            </div>

            {/* New Year */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-purple-100 flex flex-col h-full">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center">
                  <PartyPopper className="text-white" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#1b4332] text-center flex flex-col">
                <span>New Year Soiree</span>
              </h3>
              <p className="text-gray-700 text-center flex-grow mb-6">
                Ring in the new year with an extravagant appetizer layout and midnight champagne toasts for all your guests.
              </p>
              <a href="https://wa.me/254793858923" className="mt-auto block text-center font-bold text-white bg-purple-500 hover:bg-purple-600 hover:-translate-y-1 hover:shadow-md transition-all py-3 rounded-full text-sm shadow-sm border-b-4 border-purple-700 active:translate-y-0 active:border-b-0">
                Toast to the New Year 🥂
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1b4332] to-[#2d6a4f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Book Your Service?</h2>
          <p className="text-xl mb-8 text-gray-200">
            Let's discuss your needs and create a custom culinary experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/254793858923"
              className="bg-[#25d366] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#20bd5a] transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={24} />
              WhatsApp Now
            </a>
            <Link
              to="/contact"
              className="bg-[#d4af37] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#c29d2f] transition-all shadow-lg"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
