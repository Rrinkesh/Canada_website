import React, { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const ScrollNavigator = () => {
  const [showScrollUp, setShowScrollUp] = useState(false);
  const [showScrollDown, setShowScrollDown] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      setShowScrollUp(scrollY > 200);
      setShowScrollDown(scrollY + windowHeight < documentHeight - 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (direction) => {
    window.scrollTo({
      top: direction === 'top' ? 0 : document.documentElement.scrollHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed right-6 bottom-6 z-50 flex flex-col gap-2">
      {showScrollUp && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => scrollTo('top')}
          className="p-3 rounded-full bg-custom-primary/90 hover:bg-custom-primary text-white shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}

      {showScrollDown && (
        <button
          type="button"
          aria-label="Scroll to bottom"
          onClick={() => scrollTo('bottom')}
          className="p-3 rounded-full bg-custom-primary/90 hover:bg-custom-primary text-white shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default ScrollNavigator;