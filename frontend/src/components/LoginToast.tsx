import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogIn } from 'lucide-react';

interface ToastProps {
  message: string;
  onClose: () => void;
  onLogin: () => void;
}

export const LoginToast: React.FC<ToastProps> = ({ message, onClose, onLogin }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000); // Auto close after 5 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        className="fixed top-4 right-4 z-50 max-w-md"
      >
        <div className="bg-white rounded-lg shadow-2xl border-2 border-coffee-200 p-4 flex items-center gap-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-coffee-100 rounded-full flex items-center justify-center">
              <LogIn className="h-5 w-5 text-coffee-600" />
            </div>
          </div>
          
          <div className="flex-grow">
            <p className="text-coffee-900 font-medium">{message}</p>
            <button
              onClick={onLogin}
              className="text-sm text-coffee-500 hover:text-coffee-700 font-semibold mt-1"
            >
              Login now →
            </button>
          </div>
          
          <button
            onClick={onClose}
            className="flex-shrink-0 text-coffee-400 hover:text-coffee-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
