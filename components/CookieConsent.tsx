
import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'marketmaster_cookie_consent';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      // Small delay to let the initial load feel smooth
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-[60] animate-in slide-in-from-bottom-10 duration-700 ease-out">
      <div className="bg-gray-900/90 backdrop-blur-2xl border border-white/10 p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-brand-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg mb-1">Cookie Preferences</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              We use cookies to analyze site traffic and optimize your AI experience. By clicking "Accept All", you agree to our use of cookies.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
          <button 
            onClick={handleAccept}
            className="w-full sm:flex-1 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-brand-600/20"
          >
            Accept All
          </button>
          <button 
            onClick={handleDecline}
            className="w-full sm:flex-1 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 rounded-xl font-bold text-sm transition-all"
          >
            Decline
          </button>
        </div>
        
        <div className="text-center">
          <a href="#" className="text-[10px] text-gray-500 hover:text-brand-400 transition-colors uppercase tracking-widest font-bold">
            Read Privacy Policy
          </a>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
