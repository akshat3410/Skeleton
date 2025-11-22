import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')" }}
      ></div>
      
      <div className="relative z-20 max-w-4xl mx-auto px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight"
        >
          Savor the <span className="text-coffee-300">Perfect Brew!</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 text-coffee-100 max-w-2xl mx-auto"
        >
          Experience the rich aroma and exquisite taste of our ethically sourced, artisan-roasted coffee beans.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to="/menu">
            <Button size="lg" className="hover:scale-105 transition-transform">Order Now</Button>
          </Link>
          <Link to="/menu">
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white hover:scale-105 transition-transform">
              View Menu
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
