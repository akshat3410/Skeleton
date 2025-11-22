import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Admin: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-coffee-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-12">
        <h1 className="text-3xl font-serif font-bold text-coffee-900 mb-8">Admin Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold text-coffee-800 mb-2">Orders</h2>
            <p className="text-gray-600">Manage customer orders</p>
            <button className="mt-4 text-coffee-600 font-medium hover:text-coffee-800">View Orders &rarr;</button>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold text-coffee-800 mb-2">Products</h2>
            <p className="text-gray-600">Add or edit menu items</p>
            <button className="mt-4 text-coffee-600 font-medium hover:text-coffee-800">Manage Products &rarr;</button>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold text-coffee-800 mb-2">Users</h2>
            <p className="text-gray-600">View registered users</p>
            <button className="mt-4 text-coffee-600 font-medium hover:text-coffee-800">View Users &rarr;</button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
