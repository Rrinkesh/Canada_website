import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollNavigator from '@/components/ScrollNavigator';
import { Image } from '@/components/ui/image';

const WhyChooseUsPage = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Why Choose Us - Tech Krishiv";
  }, []);

  return (
    <div className="min-h-screen bg-custom-dark">
      <Navbar />
      <ScrollNavigator />
      
      <main className="pt-28 md:pt-32">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-custom-light/10 rounded-full px-4 py-1.5 mb-4">
              <div className="w-2 h-2 rounded-full bg-custom-primary mr-2"></div>
              <span className="text-sm font-medium text-white">Why Choose Us</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Your Success is Our Mission
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              We combine technical expertise with business acumen to deliver solutions that drive real growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                  Expertise That Makes a Difference
                </h2>
                <p className="text-white/70">
                  Our team brings together deep technical knowledge and industry experience to create solutions 
                  that not only solve today's challenges but prepare your business for future growth.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-custom-light/10 p-6 rounded-xl border border-custom-primary/10">
                  <div className="text-2xl font-bold text-white mb-2">10+</div>
                  <div className="text-white/70">Years of Experience</div>
                </div>
                <div className="bg-custom-light/10 p-6 rounded-xl border border-custom-primary/10">
                  <div className="text-2xl font-bold text-white mb-2">98%</div>
                  <div className="text-white/70">Client Satisfaction</div>
                </div>
                <div className="bg-custom-light/10 p-6 rounded-xl border border-custom-primary/10">
                  <div className="text-2xl font-bold text-white mb-2">200+</div>
                  <div className="text-white/70">Projects Completed</div>
                </div>
                <div className="bg-custom-light/10 p-6 rounded-xl border border-custom-primary/10">
                  <div className="text-2xl font-bold text-white mb-2">24/7</div>
                  <div className="text-white/70">Support Available</div>
                </div>
              </div>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-custom-primary/30 to-transparent z-10"></div>
              <div className="relative aspect-[4/3]">
                <Image 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&fm=webp&w=1080&q=75" 
                  alt="Team collaboration"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-2xl overflow-hidden order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-tr from-custom-primary/30 to-transparent z-10"></div>
              <div className="relative aspect-[4/3]">
                <Image 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&fm=webp&w=1080&q=75" 
                  alt="Modern office workspace"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                  Our Commitment to Excellence
                </h2>
                <p className="text-white/70">
                  We believe in delivering more than just technology solutions. Our commitment extends to 
                  understanding your business goals, providing strategic insights, and ensuring long-term success.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-custom-light/10 p-6 rounded-xl border border-custom-primary/10">
                  <h3 className="text-lg font-bold text-white mb-2">Tailored Solutions</h3>
                  <p className="text-white/70">
                    Every business is unique. We create custom solutions that align perfectly with your specific needs and goals.
                  </p>
                </div>
                
                <div className="bg-custom-light/10 p-6 rounded-xl border border-custom-primary/10">
                  <h3 className="text-lg font-bold text-white mb-2">Transparent Communication</h3>
                  <p className="text-white/70">
                    We maintain clear, open communication throughout every project, ensuring you're always informed and in control.
                  </p>
                </div>
                
                <div className="bg-custom-light/10 p-6 rounded-xl border border-custom-primary/10">
                  <h3 className="text-lg font-bold text-white mb-2">Continuous Support</h3>
                  <p className="text-white/70">
                    Our relationship doesn't end with project delivery. We provide ongoing support to ensure your continued success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default WhyChooseUsPage;