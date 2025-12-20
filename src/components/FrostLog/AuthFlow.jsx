import React, { useState, lazy, Suspense } from 'react';
import { motion as Motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// Lazy load components for better performance
const FrostLogin = lazy(() => import('./FrostLogin'));
const AuthPreloader = lazy(() => import('./AuthPreloader'));

// Loading fallback component
const LoadingFallback = () => (
  <div className="w-full h-20 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-white/30 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const AuthFlow = () => {
  const [showPreloader, setShowPreloader] = useState(false);
  const navigate = useNavigate();

  const handleLoginSuccess = (user) => {
    console.log('User logged in:', user);
    setShowPreloader(true);
  };

  const handlePreloaderComplete = () => {
    // Navigate to home page after preloader completes
    navigate('/');
  };

  return (
    <Motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#0b0b0f] to-[#1a0b2e]"
    >
      <Suspense fallback={<LoadingFallback />}>
        {showPreloader ? (
          <AuthPreloader onComplete={handlePreloaderComplete} />
        ) : (
          <FrostLogin onLoginSuccess={handleLoginSuccess} />
        )}
      </Suspense>
    </Motion.div>
  );
};

export default AuthFlow;