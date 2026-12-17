import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if scrolled down from top
      if (currentScrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      // Determine scroll direction for visibility
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // Scrolling down - hide
        setIsVisible(false);
      } else {
        // Scrolling up - show
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  // Check if we're on the home page
  const isHomePage = location.pathname === '/' ;

  // Helper function to create navigation links
  const navLink = (path, label, isHash = false) => {
    const fullPath = isHash && isHomePage ? `/#${path}` : isHash ? `/${path}` : path;
    const isActive = location.pathname === path || (isHash && location.hash === `#${path}`);
    
    return (
      <Link 
        to={fullPath} 
        className={`text-white hover:text-custom-primary focus:text-custom-primary font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-custom-primary focus:ring-offset-2 focus:ring-offset-custom-dark rounded px-2 py-1 ${isActive ? 'text-custom-primary' : ''}`}
        onClick={() => setIsOpen(false)}
        aria-current={isActive ? 'page' : undefined}
      >
        {label}
      </Link>
    );
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 
        ${isScrolled ? 'bg-custom-dark/90 backdrop-blur-md shadow-lg shadow-black/10 py-3' : 'bg-transparent py-5'} 
        ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
      role="banner"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link 
              to="/" 
              className="flex items-center focus:outline-none focus:ring-2 focus:ring-custom-primary focus:ring-offset-2 focus:ring-offset-custom-dark rounded-lg p-1"
              aria-label="Tech Krishiv Home"
            >
              <svg width="40" height="32" viewBox="0 0 47 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2" aria-hidden="true">
                <path d="M8.4506 11.8959C7.79706 11.2301 7.19375 10.6813 6.57812 10.1468C6.02842 9.66945 5.46512 9.2078 4.90781 8.73924C4.97883 8.61319 5.04985 8.48713 5.12087 8.36108C9.65254 8.36108 14.1842 8.36108 18.8192 8.36108C18.8485 8.75752 18.8824 9.2138 18.9196 9.71705C18.4728 9.88884 18.0928 10.0508 17.7024 10.182C16.5596 10.566 15.644 11.2404 15.6319 12.5193C15.5851 17.4861 15.6129 22.4535 15.6129 27.6767C16.2455 27.2365 16.7686 26.9156 17.2439 26.5351C22.1335 22.6212 27.0158 18.6982 31.8985 14.7756C32.188 14.5431 32.4782 14.3082 32.7426 14.0484C34.4742 12.347 34.2254 11.0036 31.953 10.1704C31.0253 9.83022 30.6304 9.36467 31.0302 8.23459C34.4046 8.23459 37.8382 8.22164 41.2711 8.26103C41.5252 8.26394 41.9919 8.6539 41.9825 8.84557C41.9617 9.27324 41.8243 9.83302 41.5224 10.0893C31.3783 18.7004 21.2118 27.2852 11.0373 35.8604C10.4141 36.3856 9.6978 36.8002 8.67315 37.5099C8.67315 36.5241 8.6731 35.9734 8.67315 35.4228C8.67386 28.3585 8.67987 21.2942 8.66741 14.2299C8.66611 13.4929 8.55541 12.7561 8.4506 11.8959Z" fill="#D4AF37"/>
                <path d="M37.6734 0.510155C40.8527 0.510157 43.8725 0.510157 47 0.510157C47 3.5594 47 6.50371 47 9.60049C46.5046 9.64183 45.9465 9.68838 45.458 9.72914C45.3077 9.56287 45.1998 9.49685 45.1741 9.40728C43.9828 5.2409 43.1019 4.54705 38.8123 4.5156C35.945 4.49458 33.0762 4.56949 30.2102 4.50473C28.8093 4.47308 28.2993 5.02557 28.3715 6.38952C28.4528 7.92541 28.5331 9.47998 28.3796 11.0028C28.285 11.9414 28.0061 13.1122 27.3683 13.6972C25.5914 15.3272 23.584 16.706 21.4568 18.3465C21.4568 14.3928 21.4426 10.7042 21.4619 7.01577C21.4741 4.6843 21.2589 4.44262 18.9478 4.45139C15.1776 4.46569 11.4068 4.44084 7.63739 4.50311C4.2604 4.55891 3.26782 5.33022 2.2976 8.58794C2.07033 9.35106 1.74983 9.99288 0.94873 9.694C0.525436 9.53609 0.0852043 8.7998 0.0609988 8.30467C-0.0399983 6.23863 0.0394353 4.16454 0.000584459 2.09438C-0.0196362 1.01717 0.484853 0.514334 1.51012 0.4974C2.67795 0.478106 3.84645 0.503151 5.01467 0.503462C15.8478 0.506365 26.6809 0.508087 37.6734 0.510155Z" fill="white"/>
                <path d="M37.8283 33.0313C38.6961 34.3691 39.4938 35.6147 40.4919 37.1733C37.6998 37.1733 35.1438 37.2006 32.5901 37.1365C32.2921 37.1291 31.9255 36.6645 31.7282 36.3307C29.7941 33.0578 27.8891 29.7676 25.9257 26.3962C27.5158 25.0713 29.1356 23.7217 30.8951 22.2557C33.2023 25.8471 35.4802 29.3931 37.8283 33.0313Z" fill="#D4AF37"/>
              </svg>
              <span className="text-2xl font-display font-bold text-white">Tech<span className="text-custom-primary">Krishiv</span></span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav 
            className="hidden md:flex items-center space-x-8"
            role="navigation"
            aria-label="Main navigation"
          >
            {navLink('/services', 'Services')}
            {navLink('/why-choose-us', 'Why Choose Us')}
            {navLink('/about-us', 'About Brand')}
            {navLink('/case-studies', 'Case Studies')}
            {/* {navLink('/testimonials', 'Testimonials')} */}
            {navLink('/testimonials', 'Testimonials')}

            
            <Button 
              className="btn-primary focus:ring-2 focus:ring-custom-primary focus:ring-offset-2 focus:ring-offset-custom-dark" 
              asChild
            >
              <Link to="/consultation">Book a Free Consultation</Link>
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden text-white p-2 hover:text-custom-primary focus:outline-none focus:ring-2 focus:ring-custom-primary focus:ring-offset-2 focus:ring-offset-custom-dark rounded-lg"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          id="mobile-menu"
          className={`md:hidden fixed inset-x-0 top-[63px] bg-custom-dark/95 backdrop-blur-md transition-all duration-300 ease-in-out   ${
            isOpen 
              ? 'opacity-100 translate-y-0 pointer-events-auto' 
              : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <nav className="container-custom flex flex-col space-y-4 py-6">
            {navLink('/services', 'Services')}
            {navLink('/why-choose-us', 'Why Choose Us')}
            {navLink('/about-us', 'About Brand')}
            {navLink('/case-studies', 'Case Studies')}
            {navLink('/testimonials', 'Testimonials')}
            {/* {isHomePage && navLink('/testimonials', 'Testimonials',true)} */}
            <Button 
              className="btn-primary w-full focus:ring-2 focus:ring-custom-primary focus:ring-offset-2 focus:ring-offset-custom-dark" 
              asChild
            >
              <Link to="/consultation">Book a Free Consultation</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;