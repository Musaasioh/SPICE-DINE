import { Outlet, Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Root() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="/spice and dine logo.jpg" 
                alt="Spice & Dine Logo" 
                className="h-20 w-auto object-contain mix-blend-multiply"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-[#1b4332] leading-tight">Spice & Dine</span>
                <span className="text-sm font-medium text-gray-600">by Nelson</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`transition-colors ${
                    isActive(link.path)
                      ? "text-[#2d6a4f] font-semibold"
                      : "text-gray-700 hover:text-[#2d6a4f]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-[#d4af37] text-white px-6 py-2 rounded-full hover:bg-[#c29d2f] transition-colors"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-md ${
                    isActive(link.path)
                      ? "bg-[#2d6a4f] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block bg-[#d4af37] text-white px-4 py-2 rounded-md text-center hover:bg-[#c29d2f] transition-colors"
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#1b4332] text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Spice & Dine by Nelson</h3>
              <p className="text-gray-300">
                Delicious moments, professionally served. Event catering and private chef services in Nairobi and beyond.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-gray-300 hover:text-[#d4af37] transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-300 mb-2">Nairobi, Kenya</p>
              <p className="text-gray-300 mb-4">Book via WhatsApp</p>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/_its.n.elson?igsh=MW01MTUxcG5obm9i" className="text-gray-300 hover:text-[#d4af37] transition-colors" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="#" className="text-gray-300 hover:text-[#d4af37] transition-colors">Facebook</a>
                <a href="https://vm.tiktok.com/ZS9FHgSKaoWF8-26LmM/" className="text-gray-300 hover:text-[#d4af37] transition-colors" target="_blank" rel="noopener noreferrer">TikTok</a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Spice & Dine by Nelson. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
