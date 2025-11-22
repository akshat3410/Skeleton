import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { motion } from 'framer-motion';
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import { Heart, Users, Award, Leaf, Coffee, Clock } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Passion',
      description: 'Every dish is crafted with love and attention to detail'
    },
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'Fresh Ingredients',
      description: 'We source locally and seasonally for the best quality'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Excellence',
      description: 'Award-winning chefs bringing you exceptional flavors'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Community',
      description: 'Building connections through food and hospitality'
    }
  ];

  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '50K+', label: 'Happy Customers' },
    { number: '200+', label: 'Menu Items' },
    { number: '100%', label: 'Fresh Daily' }
  ];

  return (
    <ParallaxProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow">
          {/* Hero - Orange (30%) */}
          <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-coffee-600 to-coffee-700">
            <div className="relative z-10 text-center px-6 max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
                  Our Story
                </h1>
                <p className="text-xl md:text-2xl text-coffee-100">
                  A journey of flavors, passion, and authentic dining experiences
                </p>
              </motion.div>
            </div>
          </section>

          {/* Our Story Section - White (70%) */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="text-coffee-600 font-semibold text-sm uppercase tracking-wider">Founded in 2009</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mt-4 mb-6">
                    Where Tradition Meets <span className="text-coffee-600">Innovation</span>
                  </h2>
                  <div className="space-y-4 text-coffee-700 text-lg leading-relaxed">
                    <p>
                      What started as a small neighborhood café has blossomed into a beloved dining destination. 
                      Our founder's vision was simple: create a place where people could enjoy exceptional food 
                      in a warm, welcoming atmosphere.
                    </p>
                    <p>
                      Today, we continue that tradition by combining time-honored recipes with innovative culinary 
                      techniques. Every dish tells a story, and every ingredient is carefully selected to ensure 
                      the highest quality.
                    </p>
                    <p>
                      We're more than just a restaurant – we're a community gathering place where memories are made 
                      over great food and even better company.
                    </p>
                  </div>
                </motion.div>

                <Parallax speed={10}>
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                  >
                    <div className="aspect-[4/5] rounded-4xl overflow-hidden shadow-2xl border-4 border-coffee-100">
                      <img 
                        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Restaurant Interior"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>
                </Parallax>
              </div>
            </div>
          </section>

          {/* Values Grid - White background */}
          <section className="py-24 bg-coffee-50">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mb-4">
                  Our Values
                </h2>
                <p className="text-coffee-600 text-lg max-w-2xl mx-auto">
                  The principles that guide everything we do
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="bg-white p-8 rounded-3xl border-2 border-coffee-100 hover:border-coffee-300 hover:shadow-xl transition-all text-center"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-50 border-2 border-coffee-200 rounded-2xl text-coffee-600 mb-4">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-coffee-950 mb-3">{value.title}</h3>
                    <p className="text-coffee-600">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Stats Section - Orange (30%) */}
          <section className="py-24 bg-gradient-to-r from-coffee-600 to-coffee-700">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                      {stat.number}
                    </div>
                    <div className="text-coffee-100 text-lg">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Team Section - White background */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <Parallax speed={-10}>
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="aspect-square rounded-4xl overflow-hidden shadow-2xl border-4 border-coffee-100"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      alt="Our Team"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </Parallax>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mb-6">
                    Meet Our <span className="text-coffee-600">Team</span>
                  </h2>
                  <p className="text-coffee-700 text-lg leading-relaxed mb-6">
                    Our passionate team of chefs, servers, and hospitality professionals work together 
                    to create unforgettable dining experiences. With years of combined experience and 
                    a shared love for great food, we're dedicated to making every visit special.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Coffee className="h-6 w-6 text-coffee-600" />
                      <span className="text-coffee-800">Expert baristas and chefs</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-6 w-6 text-coffee-600" />
                      <span className="text-coffee-800">Open 7 days a week</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Heart className="h-6 w-6 text-coffee-600" />
                      <span className="text-coffee-800">Made with love and care</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </ParallaxProvider>
  );
};
