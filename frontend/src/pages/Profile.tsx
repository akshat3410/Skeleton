import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { AnimatedLogo } from '../components/AnimatedLogo';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col bg-coffee-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-coffee-900 px-8 py-6 text-white flex items-center justify-between">
            <h1 className="text-2xl font-serif font-bold">My Profile</h1>
            <AnimatedLogo className="h-8 w-8 text-white" />
          </div>
          
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="flex-shrink-0">
                <img 
                  src={user.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user.email}&background=random`} 
                  alt="Profile" 
                  className="h-32 w-32 rounded-full border-4 border-coffee-100 shadow-lg"
                />
              </div>
              
              <div className="flex-grow space-y-6 w-full">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Full Name</label>
                  <div className="text-lg font-medium text-coffee-900">
                    {user.user_metadata?.full_name || 'N/A'}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Email Address</label>
                  <div className="text-lg font-medium text-coffee-900">
                    {user.email}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">User ID</label>
                  <div className="text-sm font-mono bg-gray-50 p-2 rounded border border-gray-200 text-gray-600 break-all">
                    {user.id}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-100">
                  <div className="bg-blue-50 text-blue-700 px-4 py-3 rounded-lg text-sm">
                    Logged in via {user.app_metadata?.provider || 'email'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
