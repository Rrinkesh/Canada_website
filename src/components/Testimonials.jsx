import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Image } from '@/components/ui/image';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Founder",
    company: "GrowthSprint",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "Tech Krishiv transformed our online presence completely. Their team rebuilt our website, optimized our SEO, and implemented a CRM system that has streamlined our entire sales process. We've seen a 78% increase in qualified leads since working with them.",
    rating: 5,
  },
  {
    id: 2,
    name: "David Chen",
    role: "Operations Director",
    company: "NexLevel Solutions",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "The ERP implementation by Tech Krishiv has been a game-changer for our operations. They took the time to understand our unique workflows and challenges, then delivered a solution that eliminated so many manual processes. Their support during the transition was exceptional.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Marketing Manager",
    company: "Urban Petcare",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    content: "As a local business competing with big chains, we needed to stand out online. Tech Krishiv helped us dominate local search results and build a stunning website that showcases our services beautifully. The Google My Business optimization they did has brought us dozens of new clients.",
    rating: 5,
  },
  {
    id: 4,
    name: "Michael Tran",
    role: "CEO",
    company: "Spektrum Apparel",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    content: "I was skeptical about investing in a custom e-commerce solution, but Tech Krishiv delivered exactly what our growing brand needed. Their team was responsive, creative, and deeply knowledgeable about optimization for conversions. Our sales are up 120% year-over-year.",
    rating: 4,
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const handlePrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };
  
  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 bg-custom-dark">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-custom-light/10 rounded-full px-4 py-1.5 mb-4">
            <div className="w-2 h-2 rounded-full bg-custom-primary mr-2"></div>
            <span className="text-sm font-medium text-white">Client Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Hear directly from businesses we've helped transform through our technology solutions.
          </p>
        </div>

        <div className="relative">
          <div className="mx-auto max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-5">
              {/* Display all testimonial images in a sidebar on desktop */}
              <div className="hidden md:flex md:col-span-2 bg-gradient-to-br from-custom-primary to-custom-secondary">
                <div className="w-full h-full flex flex-col justify-center p-8">
                  <div className="space-y-6">
                    {testimonials.map((testimonial, index) => (
                      <div 
                        key={testimonial.id}
                        className={`cursor-pointer transition-all duration-300 ${index === activeIndex ? 'scale-100 opacity-100' : 'scale-90 opacity-50'}`}
                        onClick={() => setActiveIndex(index)}
                      >
                        <div className="w-16 h-16 rounded-full border-4 relative overflow-hidden flex-shrink-0 bg-white/10
                          ${index === activeIndex ? 'border-white' : 'border-white/50'}">
                          <Image 
                            src={testimonial.image} 
                            alt={testimonial.name}
                            fill
                            className="object-cover w-full h-full"
                            sizes="64px"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Testimonial content */}
              <div className="col-span-1 md:col-span-3 p-8 md:p-12">
                <div>
                  <div className="flex mb-6">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                    {[...Array(5 - testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gray-300" />
                    ))}
                  </div>
                  
                  <blockquote className="text-lg italic text-custom-dark mb-6">
                    "{testimonials[activeIndex].content}"
                  </blockquote>
                  
                  <div className="flex items-center">
                    <div className="md:hidden w-12 h-12 rounded-full border-2 border-custom-primary relative overflow-hidden flex-shrink-0 bg-white/10">
                      <Image 
                        src={testimonials[activeIndex].image} 
                        alt={testimonials[activeIndex].name}
                        fill
                        className="object-cover w-full h-full"
                        sizes="48px"
                      />
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold text-custom-dark">
                        {testimonials[activeIndex].name}
                      </div>
                      <div className="text-sm text-custom-dark/70">
                        {testimonials[activeIndex].role}, {testimonials[activeIndex].company}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Navigation buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={handlePrevious}
              className="p-2 rounded-full bg-custom-light/10 text-white hover:bg-custom-light/20 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-full bg-custom-light/10 text-white hover:bg-custom-light/20 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
