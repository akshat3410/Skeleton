import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-coffee-50">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-coffee-900"></div>
    </div>
  );
};
