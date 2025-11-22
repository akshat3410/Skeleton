import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';
import { ParallaxProvider, Parallax } from 'react-scroll-parallax';
import { UtensilsCrossed, Award, Clock, Heart, ChefHat, Sparkles, ArrowRight, Star } from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <ParallaxProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow">
          {/* Hero Section - White dominant with orange accents */}
          <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
            <Parallax speed={-20} className="absolute inset-0 opacity-20">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)',
                }}
              />
            </Parallax>
            
            <div className="relative z-10 text-center px-6 max-w-4xl">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.div variants={fadeIn} className="inline-block mb-4">
                  <span className="bg-coffee-100 text-coffee-600 px-4 py-2 rounded-full text-sm font-semibold">
                    Premium Dining Experience
                  </span>
                </motion.div>
                <motion.h1 
                  variants={fadeIn}
                  className="text-6xl md:text-7xl font-serif font-bold text-coffee-950 mb-6"
                >
                  Taste the <span className="text-coffee-600">Extraordinary</span>
                </motion.h1>
                <motion.p 
                  variants={fadeIn}
                  className="text-xl md:text-2xl text-coffee-700 mb-8"
                >
                  Experience culinary excellence with every bite. Fresh ingredients, bold flavors.
                </motion.p>
                <motion.div variants={fadeIn} className="flex gap-4 justify-center">
                  <Button 
                    onClick={() => navigate('/menu')}
                    className="bg-coffee-600 hover:bg-coffee-700 text-white px-8 py-4 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all"
                  >
                    View Menu
                    <ArrowRight className="inline-block ml-2 h-5 w-5" />
                  </Button>
                  <Button 
                    onClick={() => navigate('/contact')}
                    variant="outline"
                    className="border-2 border-coffee-600 text-coffee-600 hover:bg-coffee-50 px-8 py-4 text-lg rounded-full"
                  >
                    Reserve Table
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* Fresh Ingredients Section - White background */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <Parallax speed={5}>
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  >
                    <div className="relative">
                      <div className="w-full h-[500px] rounded-4xl overflow-hidden shadow-2xl border-4 border-coffee-100">
                        <img 
                          src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                          alt="Fresh Food"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-6 -right-6 bg-coffee-600 text-white p-6 rounded-2xl shadow-xl">
                        <p className="text-4xl font-bold">100%</p>
                        <p className="text-sm">Fresh Daily</p>
                      </div>
                    </div>
                  </motion.div>
                </Parallax>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="text-coffee-600 font-semibold text-sm uppercase tracking-wider">Premium Quality</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mt-4 mb-6">
                    Fresh Ingredients, <span className="text-coffee-600">Quality Guarantee</span>
                  </h2>
                  <p className="text-coffee-700 text-lg mb-6 leading-relaxed">
                    We source only the finest, locally-sourced ingredients to bring you exceptional quality in every dish. 
                    Our commitment to freshness means you get the best flavor experience possible.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-coffee-50 border-2 border-coffee-200 p-2 rounded-lg">
                        <UtensilsCrossed className="h-6 w-6 text-coffee-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-coffee-950">Farm to Table</h4>
                        <p className="text-coffee-600 text-sm">Direct from local farms and markets</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-coffee-50 border-2 border-coffee-200 p-2 rounded-lg">
                        <ChefHat className="h-6 w-6 text-coffee-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-coffee-950">Expert Chefs</h4>
                        <p className="text-coffee-600 text-sm">Prepared by culinary professionals</p>
                      </div>
                    </div>
                  </div>
                  <Button 
                    onClick={() => navigate('/about')}
                    className="mt-8 bg-coffee-600 hover:bg-coffee-700 text-white"
                  >
                    Our Story
                  </Button>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Menu Categories - Orange accent section (30%) */}
          <section className="py-24 bg-gradient-to-br from-coffee-600 via-coffee-700 to-coffee-800">
            <div className="max-w-7xl mx-auto px-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="text-center mb-16"
              >
                <motion.h2 
                  variants={fadeIn}
                  className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                >
                  Our Signature Dishes
                </motion.h2>
                <motion.p 
                  variants={fadeIn}
                  className="text-coffee-100 text-lg max-w-2xl mx-auto"
                >
                  Discover a weekly lineup of gourmet delights, from hearty mains to indulgent desserts.
                </motion.p>
              </motion.div>

              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {[
                  { name: 'Pasta', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', desc: 'Handmade perfection' },
                  { name: 'Steak', img: 'https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', desc: 'Premium aged beef' },
                  { name: 'Seafood', img: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', desc: 'Fresh from ocean' },
                  { name: 'Desserts', img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', desc: 'Sweet endings' }
                ].map((item, index) => (
                  <motion.div
                    key={item.name}
                    variants={fadeIn}
                    whileHover={{ scale: 1.05, y: -10 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-xl cursor-pointer transition-all"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-xl font-semibold text-coffee-950 mb-2">{item.name}</h3>
                      <p className="text-coffee-600 text-sm mb-4">{item.desc}</p>
                      <Button 
                        size="sm"
                        className="bg-coffee-600 hover:bg-coffee-700 text-white rounded-full"
                        onClick={() => navigate('/menu')}
                      >
                        Explore
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <div className="text-center mt-12">
                <Button 
                  onClick={() => navigate('/menu')}
                  className="bg-white text-coffee-700 hover:bg-coffee-50 px-8 py-4 text-lg rounded-full shadow-lg"
                >
                  Full Menu
                  <ArrowRight className="inline-block ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </section>

          {/* Why Choose Us - White background */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mb-4">
                  Why <span className="text-coffee-600">Dine</span> With Us
                </h2>
                <p className="text-coffee-600 text-lg max-w-2xl mx-auto">
                  More than just a meal, we offer an unforgettable dining experience
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { 
                    icon: <ChefHat className="h-8 w-8" />, 
                    title: 'Master Chefs', 
                    desc: 'Experienced culinary artists creating extraordinary dishes' 
                  },
                  { 
                    icon: <Sparkles className="h-8 w-8" />, 
                    title: 'Ambiance', 
                    desc: 'Elegant atmosphere perfect for any occasion' 
                  },
                  { 
                    icon: <Heart className="h-8 w-8" />, 
                    title: 'Made with Love', 
                    desc: 'Every dish prepared with passion and dedication' 
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="text-center p-8 rounded-3xl border-2 border-coffee-100 hover:border-coffee-300 hover:shadow-lg transition-all"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-50 border-2 border-coffee-200 rounded-2xl text-coffee-600 mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-coffee-950 mb-3">{feature.title}</h3>
                    <p className="text-coffee-600">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials - Light background */}
          <section className="py-24 bg-coffee-50">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-serif font-bold text-coffee-950 mb-4">
                What Our Guests Say
              </h2>
              <p className="text-coffee-600 mb-12">Real reviews from real food lovers</p>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border-2 border-coffee-100"
              >
                <div className="flex justify-center gap-1 mb-4">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="h-6 w-6 fill-coffee-400 text-coffee-400" />
                  ))}
                </div>
                <p className="text-xl text-coffee-800 italic mb-6">
                  "Absolutely incredible! The food was exquisite, the service impeccable, and the ambiance perfect. 
                  This is now our go-to restaurant for special occasions."
                </p>
                <p className="font-semibold text-coffee-950">— Michael Rodriguez</p>
                <p className="text-coffee-600 text-sm">Food Critic</p>
              </motion.div>
            </div>
          </section>

          {/* CTA Section - Orange accent (final 30% touch) */}
          <section className="py-20 bg-gradient-to-r from-coffee-600 to-coffee-700">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
                Reserve Your Table Today
              </h2>
              <p className="text-coffee-100 text-lg mb-8">
                Experience fine dining at its best. Book your reservation now.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => navigate('/contact')}
                  className="bg-white text-coffee-600 hover:bg-coffee-50 px-8 py-4 text-lg rounded-full shadow-xl"
                >
                  Make Reservation
                </Button>
                <Button 
                  onClick={() => navigate('/menu')}
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg rounded-full"
                >
                  View Menu
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </ParallaxProvider>
  );
};
