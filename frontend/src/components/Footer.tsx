import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { AnimatedLogo } from './AnimatedLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-coffee-900 text-coffee-100 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-2 text-2xl font-serif font-bold mb-4">
            <AnimatedLogo className="h-8 w-8" />
            <span>CoffeeCafé</span>
          </div>
          <p className="text-coffee-200">
            Savor the perfect brew with our premium selection of ethically sourced beans.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-coffee-300">Home</a></li>
            <li><a href="#" className="hover:text-coffee-300">Menu</a></li>
            <li><a href="#" className="hover:text-coffee-300">About Us</a></li>
            <li><a href="#" className="hover:text-coffee-300">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4">Contact</h4>
          <ul className="space-y-2 text-coffee-200">
            <li>123 Coffee Lane</li>
            <li>Brew City, BC 12345</li>
            <li>hello@coffeecafe.com</li>
            <li>(555) 123-4567</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-coffee-300"><Facebook /></a>
            <a href="#" className="hover:text-coffee-300"><Instagram /></a>
            <a href="#" className="hover:text-coffee-300"><Twitter /></a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-coffee-800 text-center text-coffee-300">
        <p>&copy; 2024 CoffeeCafé. All rights reserved.</p>
      </div>
    </footer>
  );
};
