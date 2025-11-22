import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AnimatedLogo } from '../components/AnimatedLogo';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const { setUserData } = useAuth();
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('username', email);
      formData.append('password', password);
      
      const response = await api.post('/auth/login', formData, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });

      // Login successful, update auth context and navigate
      if (response.data && response.data.user) {
        setUserData(response.data.user);
        navigate('/');
      }
    } catch (err: any) {
      console.error("Login Error:", err);
      if (err.response?.status === 401) {
        setError("Incorrect password or invalid credentials.");
      } else if (err.response?.status === 429) {
        setError("Too many login attempts. Please try again later.");
      } else {
        setError(err.response?.data?.detail || "An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-coffee-50">
      <Navbar />
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full">
          <div className="text-center mb-8">
            <AnimatedLogo className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-3xl font-serif font-bold text-coffee-900">Welcome Back</h2>
            <p className="text-coffee-600">Sign in to your account</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-coffee-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent outline-none"
                required
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-coffee-700">Password</label>
                <Link to="/forgot-password" className="text-sm text-coffee-500 hover:text-coffee-700 font-medium">
                  Forgot password?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent outline-none"
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-coffee-600">
            Don't have an account?{' '}
            <Link to="/signup" className="text-coffee-500 font-bold hover:underline">
              Sign up
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
