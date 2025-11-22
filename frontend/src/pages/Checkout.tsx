import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { PaymentForm } from '../components/PaymentForm';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { motion } from 'framer-motion';
import { ShoppingBag, CreditCard, CheckCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');

export const Checkout: React.FC = () => {
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderId, setOrderId] = useState<string>('');
  const [clientSecret, setClientSecret] = useState<string>('');
  const [paymentIntentId, setPaymentIntentId] = useState<string>('');

  // Customer info form state
  const [customerInfo, setCustomerInfo] = useState({
    name: user?.full_name || '',
    email: user?.email || '',
    phone: '',
    notes: ''
  });

  // Calculate totals
  const tax = cartTotal * 0.08; // 8% tax
  const total = cartTotal + tax;

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0 && !showConfirmation) {
      navigate('/menu');
    }
  }, [items, navigate, showConfirmation]);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  // Create payment intent when component mounts
  useEffect(() => {
    const createIntent = async () => {
      if (total > 0 && !clientSecret) {
        try {
          const response = await api.createPaymentIntent(total);
          setClientSecret(response.client_secret);
          setPaymentIntentId(response.payment_intent_id);
        } catch (error) {
          console.error('Failed to create payment intent:', error);
        }
      }
    };
    createIntent();
  }, [total, clientSecret]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handlePaymentSuccess = async () => {
    try {
      // Here you would create the order in your database
      // For now, we'll just show confirmation
      setOrderId(paymentIntentId);
      setShowConfirmation(true);
      clearCart();
    } catch (error) {
      console.error('Order creation failed:', error);
      alert('Payment succeeded but order creation failed. Please contact support.');
    }
  };

  const handlePaymentError = (error: string) => {
    alert(`Payment failed: ${error}`);
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen flex flex-col bg-coffee-50">
        <Navbar />
        <main className="flex-grow flex items-center justify-center px-6 py-12">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            <Card className="max-w-md w-full text-center p-12 space-y-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
              </motion.div>
              <h1 className="text-3xl font-serif font-bold text-coffee-900">Payment Successful!</h1>
              <p className="text-coffee-600">
                Thank you for your order. Your payment has been processed successfully.
              </p>
              <div className="bg-coffee-100 rounded-lg p-4">
                <p className="text-sm text-coffee-500 mb-1">Order ID</p>
                <p className="font-mono text-coffee-900 font-bold">{orderId.slice(0, 12).toUpperCase()}</p>
              </div>
              <div className="space-y-3 pt-4">
                <Button 
                  onClick={() => navigate('/menu')} 
                  className="w-full"
                >
                  Continue Shopping
                </Button>
                <Button 
                  onClick={() => navigate('/')} 
                  variant="outline"
                  className="w-full"
                >
                  Back to Home
                </Button>
              </div>
            </Card>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-coffee-50">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-6 py-12 w-full">
        <button
          onClick={() => navigate('/menu')}
          className="flex items-center gap-2 text-coffee-600 hover:text-coffee-800 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Menu
        </button>

        <h1 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Customer Info & Payment */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-serif font-bold text-coffee-900 mb-6">Customer Information</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-coffee-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={customerInfo.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-coffee-200 focus:border-coffee-500 focus:outline-none transition-colors"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-coffee-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={customerInfo.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-coffee-200 focus:border-coffee-500 focus:outline-none transition-colors"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-coffee-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={customerInfo.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-coffee-200 focus:border-coffee-500 focus:outline-none transition-colors"
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-coffee-700 mb-2">
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={customerInfo.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border-2 border-coffee-200 focus:border-coffee-500 focus:outline-none transition-colors resize-none"
                    placeholder="Any special requests or dietary restrictions..."
                  />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-serif font-bold text-coffee-900 mb-6 flex items-center gap-2">
                <CreditCard className="h-6 w-6 text-coffee-500" />
                Payment Method
              </h2>
              {clientSecret ? (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <PaymentForm 
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                    amount={total}
                  />
                </Elements>
              ) : (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-coffee-500" />
                </div>
              )}
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-6">
              <h2 className="text-2xl font-serif font-bold text-coffee-900 mb-6 flex items-center gap-2">
                <ShoppingBag className="h-6 w-6 text-coffee-500" />
                Order Summary
              </h2>

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 pb-4 border-b border-coffee-100 last:border-b-0">
                    <img 
                      src={item.image_url} 
                      alt={item.name} 
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-grow">
                      <h3 className="font-bold text-coffee-900 text-sm">{item.name}</h3>
                      <p className="text-coffee-600 text-sm">Qty: {item.quantity}</p>
                      <p className="text-coffee-600 font-medium text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-coffee-200 pt-4">
                <div className="flex justify-between text-coffee-700">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-coffee-700">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-coffee-900 border-t border-coffee-200 pt-3">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <p className="text-xs text-coffee-500 text-center mt-6">
                By completing this purchase, you agree to our terms and conditions
              </p>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
