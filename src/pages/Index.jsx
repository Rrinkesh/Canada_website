import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import CaseStudies from '@/components/CaseStudies';
import Team from '@/components/Team';
import ClientLogos from '@/components/ClientLogos';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import ScrollNavigator from '@/components/ScrollNavigator';

const Index = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const testimonialsRef = useRef(null);

  useEffect(() => {
    document.title = "Tech Krishiv - Empowering Your Digital Success";

    const animateOnScroll = () => {
      const animatableElements = document.querySelectorAll('.animate-fade-in');
      animatableElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 150) {
          element.style.animationPlayState = 'running';
        }
      });

      const sections = document.querySelectorAll('.section-fade-in');
      sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (sectionTop < windowHeight - 150) {
          section.classList.add('section-visible');
        }
      });
    };

    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', animateOnScroll);
  }, []);

  // Scroll to testimonials and update path
  useEffect(() => {
    if (location.pathname === '/testimonials' && testimonialsRef.current) {
      setTimeout(() => {
        testimonialsRef.current.scrollIntoView({ behavior: 'smooth' });

        // After scrolling, replace path with "/"
        setTimeout(() => {
          navigate('/', { replace: true });
        }, 800); // Wait a bit after scroll finishes
      }, 300); // Slight delay to ensure DOM is ready
    }
  }, [location, navigate]);

  return (
    <div className="min-h-screen bg-custom-dark">
      <Navbar />
      <ScrollNavigator />
      <Hero />
      <Services />
      <WhyChooseUs />
      <CaseStudies />
      <Team />
      <ClientLogos />
      
      <div ref={testimonialsRef}>
        <Testimonials />
      </div>

      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
