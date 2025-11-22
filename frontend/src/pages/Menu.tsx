import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { api, type Product } from '../services/api';
import { ShoppingBag, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import { LoginToast } from '../components/LoginToast';

export const Menu: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showLoginToast, setShowLoginToast] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'coffee', name: 'Coffee' },
    { id: 'food', name: 'Food' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'drinks', name: 'Drinks' }
  ];

  const handleAddToCart = (product: Product) => {
    if (!user) {
      setShowLoginToast(true);
      return;
    }
    addToCart(product);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        if (data.length > 0) {
          setProducts(data);
        } else {
          setProducts([
            {
              id: '1',
              name: 'Signature Espresso',
              description: 'Rich, full-bodied espresso with notes of dark chocolate.',
              price: 3.50,
              image_url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              category: 'coffee'
            },
            {
              id: '2',
              name: 'Cappuccino',
              description: 'Espresso with steamed milk and foam.',
              price: 4.50,
              image_url: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              category: 'coffee'
            },
            {
              id: '3',
              name: 'Caramel Macchiato',
              description: 'Steamed milk with vanilla and caramel drizzle.',
              price: 5.00,
              image_url: 'https://images.unsplash.com/photo-1485808191679-5f8c7c8606af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              category: 'coffee'
            },
            {
              id: '4',
              name: 'Margherita Pizza',
              description: 'Fresh mozzarella, tomato, and basil.',
              price: 12.00,
              image_url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              category: 'food'
            },
            {
              id: '5',
              name: 'Caesar Salad',
              description: 'Crisp romaine with parmesan and croutons.',
              price: 9.00,
              image_url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              category: 'food'
            },
            {
              id: '6',
              name: 'Chocolate Cake',
              description: 'Decadent chocolate layer cake.',
              price: 6.50,
              image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              category: 'desserts'
            }
          ]);
        }
      } catch (e) {
        console.log("Error fetching products", e);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <ParallaxProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <main className="flex-grow">
          {/* Hero Section - 30% orange */}
          <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-coffee-600 to-coffee-700">
            <div className="relative z-10 text-center px-6 max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
                  Our Menu
                </h1>
                <p className="text-xl text-coffee-100 max-w-2xl mx-auto">
                  Discover our carefully crafted selection of food and beverages
                </p>
              </motion.div>
            </div>
          </section>

          {/* Search and Filters - White background */}
          <section className="bg-white shadow-md sticky top-20 z-20 py-6 border-b-2 border-coffee-100">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-coffee-400" />
                  <input
                    type="text"
                    placeholder="Search menu..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-coffee-200 focus:border-coffee-500 focus:outline-none transition-colors bg-white"
                  />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                        selectedCategory === category.id
                          ? 'bg-coffee-600 text-white shadow-lg'
                          : 'bg-white border-2 border-coffee-200 text-coffee-700 hover:border-coffee-400'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Products Grid - White background (70%) */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-coffee-600"></div>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-xl text-coffee-600">No items found</p>
                </div>
              ) : (
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.1 }
                    }
                  }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 }
                      }}
                      whileHover={{ y: -10, transition: { duration: 0.3 } }}
                      className="bg-white rounded-3xl overflow-hidden shadow-lg border-2 border-coffee-100 hover:border-coffee-300 hover:shadow-2xl transition-all cursor-pointer group"
                    >
                      <div className="aspect-square overflow-hidden relative">
                        <img 
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-4 right-4 bg-coffee-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                          ${product.price.toFixed(2)}
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-2xl font-semibold text-coffee-950 mb-2">{product.name}</h3>
                        <p className="text-coffee-600 mb-4 line-clamp-2">{product.description}</p>
                        
                        <Button
                          onClick={() => handleAddToCart(product)}
                          className="w-full bg-coffee-600 hover:bg-coffee-700 text-white rounded-full py-3 flex items-center justify-center gap-2 transform hover:scale-105 transition-all shadow-md"
                        >
                          <ShoppingBag className="h-5 w-5" />
                          Add to Cart
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </section>
        </main>

        <Footer />
        
        {showLoginToast && (
          <LoginToast
            message="Please login to add items to your cart"
            onClose={() => setShowLoginToast(false)}
            onLogin={() => {
              setShowLoginToast(false);
              navigate('/login');
            }}
          />
        )}
      </div>
    </ParallaxProvider>
  );
};
