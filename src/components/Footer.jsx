import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-indigo-900 text-indigo-100 mt-16">
      {/* Top Section */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand & About */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">SportShop</h2>
          <p className="text-indigo-200 leading-relaxed mb-6">
            Your one-stop shop for high-quality sports gear and apparel. 
            Stay active, stay motivated, and push your limits with SportShop!
          </p>

          <div className="flex space-x-4">
            <a href="https://www.facebook.com/longchhor.heng.1/" className="hover:opacity-80 transition transform hover:scale-110">
              <img src="https://static.vecteezy.com/system/resources/previews/012/660/856/non_2x/facebook-logo-on-transparent-isolated-background-free-vector.jpg" alt="Facebook" className="w-6 h-6 rounded-full" />
            </a>
            <a href="https://web.telegram.org/a/" className="hover:opacity-80 transition transform hover:scale-110">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHs6pykYH-6K2ZH25Ggj_ar2K3z-0om5Ra0w&s" alt="telegram" className="w-6 h-6 rounded-full" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="text-indigo-200 hover:text-pink-300 transition-colors duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link to="/Shop" className="text-indigo-200 hover:text-pink-300 transition-colors duration-300">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/About" className="text-indigo-200 hover:text-pink-300 transition-colors duration-300">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/Contact" className="text-indigo-200 hover:text-pink-300 transition-colors duration-300">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-indigo-200">
            <li className="flex items-center space-x-3">
              <span>📧</span>
              <p>Email: <span className="text-white">support@sportshop.com</span></p>
            </li>
            <li className="flex items-center space-x-3">
              <span>📞</span>
              <p>Phone: <span className="text-white">+855 12 345 678</span></p>
            </li>
            <li className="flex items-center space-x-3">
              <span>📍</span>
              <p>Location: <span className="text-white">Phnom Penh, Cambodia</span></p>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-indigo-700 text-center py-4 text-sm text-indigo-200">
        © {new Date().getFullYear()} <span className="text-white font-medium">SportShop</span>. All rights reserved.
      </div>
    </footer>
  );
}