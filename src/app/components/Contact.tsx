import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Linkedin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: "",
    date: "",
    guests: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `New Quote Request from ${formData.name}`;
    const body = `Name: ${formData.name}
Phone: ${formData.phone}
Event Type: ${formData.eventType}
Date: ${formData.date}
Guests: ${formData.guests}

Message:
${formData.message}`.trim();

    window.location.href = `mailto:spiceanddine@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Optional: still show the alert
    alert("Opening your email client to send the request...");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1b4332]/90 to-[#2d6a4f]/80 z-10"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1646781621977-7540bee82942?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Contact us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl md:text-2xl text-gray-200">
            Let's start planning your perfect culinary experience
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1b4332] mb-6">Get In Touch</h2>
              <p className="text-gray-700 text-lg mb-8">
                Ready to elevate your event or dining experience? Reach out to us through WhatsApp for the fastest response, or fill out the booking form and we'll contact you shortly.
              </p>

              {/* Quick Contact */}
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#1b4332] mb-1">Location</h3>
                    <p className="text-gray-700">Nairobi, Kenya</p>
                    <p className="text-gray-600 text-sm">Serving Nairobi and surrounding areas</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#1b4332] mb-1">Phone</h3>
                    <p className="text-gray-700">0793858923</p>
                    <p className="text-gray-600 text-sm">Mon-Sat: 8am - 8pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#1b4332] mb-1">Email</h3>
                    <p className="text-gray-700">spiceanddine@gmail.com</p>
                    <p className="text-gray-600 text-sm">We'll respond within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-[#25d366] p-6 rounded-2xl text-white mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <MessageCircle size={32} />
                  <h3 className="text-2xl font-bold">Book via WhatsApp</h3>
                </div>
                <p className="mb-4">Get instant responses and quick booking confirmation</p>
                <a
                  href="https://wa.me/254793858923"
                  className="inline-block bg-white text-[#25d366] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  Start WhatsApp Chat
                </a>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-semibold text-[#1b4332] mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/_its.n.elson?igsh=MW01MTUxcG5obm9i"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors"
                  >
                    <Instagram className="text-white" size={24} />
                  </a>
                  <a
                    href="https://vm.tiktok.com/ZS9FHgSKaoWF8-26LmM/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors"
                  >
                    <Facebook className="text-white" size={24} />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#2d6a4f] rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors"
                  >
                    <Linkedin className="text-white" size={24} />
                  </a>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div>
              <div className="bg-[#f1faee] p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold text-[#1b4332] mb-6">Request a Quote</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent"
                      placeholder="+254 XXX XXX XXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="eventType" className="block text-gray-700 font-semibold mb-2">
                      Event Type *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent"
                    >
                      <option value="">Select event type</option>
                      <option value="event-catering">Event Catering</option>
                      <option value="private-chef">Private Chef Experience</option>
                      <option value="meal-prep">Meal Prep</option>
                      <option value="bbq">BBQ & Grill</option>
                      <option value="office-catering">Office Catering</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="date" className="block text-gray-700 font-semibold mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="guests" className="block text-gray-700 font-semibold mb-2">
                      Number of Guests *
                    </label>
                    <input
                      type="number"
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent"
                      placeholder="Number of people"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                      Additional Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent resize-none"
                      placeholder="Tell us about your event, dietary restrictions, or special requests..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#d4af37] text-white py-4 rounded-full font-semibold text-lg hover:bg-[#c29d2f] transition-colors shadow-lg"
                  >
                    Submit Request
                  </button>

                  <p className="text-gray-600 text-sm text-center">
                    We'll contact you within 24 hours to discuss your requirements
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758272133417-011aebb36018?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Chef serving clients"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#1b4332] mb-4">Why Book With Us?</h2>
              <ul className="space-y-4 text-gray-700 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-[#d4af37] text-2xl">✓</span>
                  <span>Professional service with over 12 years of experience</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#d4af37] text-2xl">✓</span>
                  <span>Customized menus tailored to your preferences</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#d4af37] text-2xl">✓</span>
                  <span>Fresh, locally-sourced ingredients</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#d4af37] text-2xl">✓</span>
                  <span>Timely, reliable, and stress-free service</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#d4af37] text-2xl">✓</span>
                  <span>Competitive pricing with transparent quotes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
