import React from 'react';
import { Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram, } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  
  return (
    <footer className={`text-white relative w-full  ${isHomePage ? '' : 'bg-[#0A0A0A]'}`}>
      {/* Wave SVG at the top of footer */}
      <div className={`wave-container overflow-hidden w-full  ${isHomePage ? 'bg-[#ff9d00]' : 'bg-[#0A0A0A]'}` }>
        <svg 
          className="w-full h-24 -mb-1   "
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none"
        >
          <path 
            fill="#0A0A0A" 
            fillOpacity="1" 
            d="M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,186.7C672,203,768,181,864,165.3C960,149,1056,139,1152,154.7C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            className="wave-path transition-all duration-700 ease-in-out  "
          ></path>
        </svg>
      </div>
      
      <div className="container-custom w-full bg-[#0A0A0A] pt-16 pb-6 border-t border-custom-primary/20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div>
            <h3 className="text-xl font-display font-bold mb-6">Tech<span className="text-custom-primary">Krishiv</span></h3>
            <p className="text-white/70 mb-6">
              Empowering startups and small businesses with technology solutions designed for growth and efficiency.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=61571684369933" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-custom-primary hover:text-black transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://x.com/techkrishiv" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-custom-primary hover:text-black transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/techkrishiv-techkrishiv-6035a4351/" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-custom-primary hover:text-black transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/techkrishiv555/" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-custom-primary hover:text-black transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {[
                { name: "ERP Solutions", href: "/services" },
                { name: "CRM Implementation", href: "/services" },
                { name: "Web Development", href: "/services" },
                { name: "Digital Marketing", href: "/services" },
                { name: "SEO", href: "/services" },
                { name: "Mobile Applications", href: "/services" },
              ].map((service, index) => (
                <li key={index}>
                  <Link to={service.href} className="text-white/70 hover:text-custom-primary transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Useful Links</h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", href: "/about-us" },
                { name: "Why Choose Us", href: "/why-choose-us" },
                { name: "Case Studies", href: "/case-studies" },
                { name: "Testimonials", href: "/testimonials" },
                { name: "Privacy Policy", href: "/privacy-and-policy" },
                { name: "Terms of Service", href: "/terms-and-conditons" },
              ].map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-white/70 hover:text-custom-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-custom-primary mr-3" />
                <div className="flex flex-col">
                  <a href="tel:+12367856475" className="text-white/70 hover:text-custom-primary transition-colors flex items-center">
                    <span className="mr-2">🇨🇦</span> +1 (236) 785-6475
                  </a>
                  <a href="tel:+917505353897" className="text-white/70 hover:text-custom-primary transition-colors flex items-center mt-2">
                    <span className="mr-2">🇮🇳</span> +91 7505353897
                  </a>
                </div>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-custom-primary mr-3" />
                <a href="mailto:info@techkrishiv.com" className="text-white/70 hover:text-custom-primary transition-colors">
                  info@techkrishiv.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          <p>© {new Date().getFullYear()} TechKrishiv. All rights reserved.</p>
        </div>
      </div>

      {/* Optional: Add a second wave at the bottom */}
      {/* <div className="wave-container overflow-hidden w-full">
        <svg 
          className="w-full h-16 rotate-180"
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path 
            fill="#0A0A0A" 
            fillOpacity="0.3" 
            d="M0,96L60,112C120,128,240,160,360,165.3C480,171,600,149,720,128C840,107,960,85,1080,96C1200,107,1320,149,1380,170.7L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
            className="wave-path-bottom"
          ></path>
        </svg>
      </div> */}

      {/* Add this CSS to your component or in a separate CSS file */}
      <style jsx>{`
        @keyframes wave {
          0% { d: path("M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,186.7C672,203,768,181,864,165.3C960,149,1056,139,1152,154.7C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"); }
          50% { d: path("M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,117.3C672,117,768,171,864,197.3C960,224,1056,224,1152,208C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"); }
          100% { d: path("M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,186.7C672,203,768,181,864,165.3C960,149,1056,139,1152,154.7C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"); }
        }
        
        .wave-path {
          animation: wave 15s ease-in-out infinite;
        }
        
        .wave-path:hover {
          animation-play-state: paused;
        }
        
        .wave-path-bottom {
          opacity: 0.3;
          filter: blur(2px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;