import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'Address',
      details: ['123 Restaurant Street', 'Food City, FC 12345']
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'Phone',
      details: ['(555) 123-4567', 'Mon-Sun: 8AM - 10PM']
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: 'Email',
      details: ['info@restaurant.com', 'reservations@restaurant.com']
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Hours',
      details: ['Mon-Thu: 8AM - 10PM', 'Fri-Sun: 8AM - 11PM']
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero - Orange (30%) */}
        <section className="bg-gradient-to-r from-coffee-600 to-coffee-700 py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
                Get In Touch
              </h1>
              <p className="text-xl text-coffee-100 max-w-2xl mx-auto">
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info Cards - White (70%) */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-white border-2 border-coffee-100 hover:border-coffee-300 rounded-2xl transition-all"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-coffee-50 border-2 border-coffee-200 text-coffee-600 rounded-xl mb-4">
                    {info.icon}
                  </div>
                  <h3 className="font-semibold text-coffee-950 mb-2">{info.title}</h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-coffee-600 text-sm">{detail}</p>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map - White background */}
        <section className="py-16 bg-coffee-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white p-8 rounded-3xl shadow-lg border-2 border-coffee-100"
              >
                <h2 className="text-3xl font-serif font-bold text-coffee-950 mb-6">
                  Send Us a Message
                </h2>
                
                {submitted ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl"
                  >
                    ✓ Thank you! We'll get back to you soon.
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-coffee-700 font-medium mb-2">Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border-2 border-coffee-200 focus:border-coffee-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-coffee-700 font-medium mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border-2 border-coffee-200 focus:border-coffee-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-coffee-700 font-medium mb-2">Message</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border-2 border-coffee-200 focus:border-coffee-500 focus:outline-none transition-colors resize-none"
                      />
                    </div>
                    <Button 
                      type="submit"
                      className="w-full bg-coffee-600 hover:bg-coffee-700 text-white py-3 rounded-xl shadow-md"
                    >
                      Send Message
                    </Button>
                  </form>
                )}
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="h-full min-h-[400px]"
              >
                <div className="bg-white h-full rounded-3xl overflow-hidden shadow-lg border-2 border-coffee-100 relative">
                  <iframe
                    title="Restaurant Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
