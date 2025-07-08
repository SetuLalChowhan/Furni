"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import FooterLogo from "@/assets/images/footerLogo.png";

// React Icons
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setEmail('');
  };

  return (
    <footer className="bg-[#D25448] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Newsletter Section */}
          <div className="md:col-span-1">
            <div className='w-[213px]'>
              <Image
                src={FooterLogo}
                alt="Cane House Logo"
                className="w-full h-auto"
              />
            </div>

            <div className="mb-6 mt-6">
              <p className="text-sm mb-4">
                Get exclusive updates and subscribe to our newsletter
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-2 text-white placeholder-[#FEFEFE] border-b border-b-white bg-transparent focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="bg-white text-[#D25448] px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors w-fit"
                >
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>

          {/* Useful Links */}
          <div className="md:col-span-1">
            <h3 className="font-semibold mb-4">Useful Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:opacity-80 transition-opacity">Home</Link></li>
              <li><Link href="/about" className="hover:opacity-80 transition-opacity">About Us</Link></li>
              <li><Link href="/shop" className="hover:opacity-80 transition-opacity">Shop Now</Link></li>
              <li><Link href="/contact" className="hover:opacity-80 transition-opacity">Contact Us</Link></li>
            </ul>
          </div>

          {/* Privacy */}
          <div className="md:col-span-1">
            <h3 className="font-semibold mb-4">Privacy</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:opacity-80 transition-opacity">Company Policy</Link></li>
              <li><Link href="/privacy-security" className="hover:opacity-80 transition-opacity">Privacy & Security Policy</Link></li>
              <li><Link href="/returns" className="hover:opacity-80 transition-opacity">Refund / Return & Exchange</Link></li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="md:col-span-1">
            <h3 className="font-semibold mb-4">Get in touch</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium">Need assistance? Give us a call</p>
                <p className="opacity-90">+880123456789</p>
              </div>
              <div>
                <p className="font-medium">Have questions or suggestions?</p>
                <p className="opacity-90">info@example.com</p>
              </div>

              {/* Social Media Icons */}
              <div className="flex space-x-3 mt-4">
                <Link 
                  href="https://facebook.com"
                  className="bg-white p-2 rounded-full hover:opacity-90 transition-colors"
                  aria-label="Facebook"
                >
                  <FaFacebookF color="#D25448" size={18} />
                </Link>
                <Link 
                  href="https://instagram.com"
                  className="bg-white p-2 rounded-full hover:opacity-90 transition-colors"
                  aria-label="Instagram"
                >
                  <FaInstagram color="#D25448" size={18} />
                </Link>
                <Link 
                  href="https://youtube.com"
                  className="bg-white p-2 rounded-full hover:opacity-90 transition-colors"
                  aria-label="YouTube"
                >
                  <FaYoutube color="#D25448" size={18} />
                </Link>
                <Link 
                  href="https://twitter.com"
                  className="bg-white p-2 rounded-full hover:opacity-90 transition-colors"
                  aria-label="Twitter"
                >
                  <FaTwitter color="#D25448" size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white border-opacity-20 mt-8 pt-6 text-center">
          <p className="text-sm opacity-90">
            Copyright © Cane House Bangladesh 2024
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
