import React from 'react';
import logo from '../assets/logo.png';
import whatsapp from '../assets/whatsapp.png';
import insta from '../assets/insta.webp';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Logo & Tagline */}
        <div className="flex flex-col items-start">
          <img src={logo} alt="ApnaCart Logo" className="h-16 mb-4" />
          <p className="text-sm text-gray-400">Farm Fresh Veggies delivered to your door</p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col">
          <h3 className="text-white font-semibold text-lg mb-3">Contact Us</h3>
          <p className="text-sm mb-1">📧 apnacart9@gmail.com</p>
          <p className="text-sm mb-1">📞 9100018181</p>
          <p className="text-sm">📍 Chitrapuri Colony</p>
        </div>

        {/* Services */}
        <div className="flex flex-col">
          <h3 className="text-white font-semibold text-lg mb-3">Our Services</h3>
          <ul className="text-sm space-y-1">
            <li className="hover:text-white transition">🥬 Small Cart</li>
            <li className="hover:text-white transition">🥕 Medium Cart</li>
          </ul>
        </div>

        {/* Order via WhatsApp */}
        <div className="flex flex-col">
          <h3 className="text-white font-semibold text-lg mb-3">Order on WhatsApp</h3>
          <a
            href="https://wa.me/+919100018181"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:scale-105 transition-transform duration-300"
          >
            <img src={whatsapp} alt="WhatsApp" className="w-12 h-12" />
            <span className="text-sm">Chat with ApnaCart</span>
          </a>
        </div>
      </div>

      {/* Social Media */}
      <div className="flex justify-center mt-10">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition duration-300"
        >
          <img src={insta} alt="Instagram" className="w-10 h-10" />
        </a>
      </div>

      {/* Copyright */}
      <div className="text-center mt-6 text-xs text-gray-500">
        © 2025 ApnaCart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
