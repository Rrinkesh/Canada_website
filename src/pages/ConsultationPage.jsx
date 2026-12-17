import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { FadeInSection } from '@/components/FadeInSection';
import ScrollNavigator from '@/components/ScrollNavigator';
import emailjs from '@emailjs/browser';

const ConsultationPage = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    date: '',
    time: '',
    timezone: '',
    message: ''
  });

  React.useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Book a Free Consultation - Tech Krishiv";
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      service: formData.service,
      date: formData.date,
      time: formData.time,
      timezone: formData.timezone,
      message: formData.message
    };

    // console.log("templete",templateParams)

    try {
      await emailjs.send(
        'service_uz9t6ui', 
        'template_ds1h19m', 
        templateParams,
        // Public key would typically go here, but it's best to set this up in your EmailJS init function
        'ne5hQ4lOZZqs-puBb'
      );
      
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        date: '',
        time: '',
        timezone: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('There was an error sending your consultation request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-custom-dark ">
      <Navbar />
      <ScrollNavigator />
      
      <main className="pt-28 md:pt-32 ">
        <section className="section-padding">
          <div className="container-custom">
            <FadeInSection>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                  Schedule Your <span className="text-gradient">Strategy Call</span>
                </h1>
                <p className="text-white/70 text-lg">
                  Connect with our technology experts for a free 30-minute consultation to discuss 
                  your business challenges and discover how our solutions can help you scale.
                </p>
              </div>
            </FadeInSection>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <FadeInSection>
                <div className="bg-custom-light/5 p-8 rounded-xl border border-custom-primary/10">
                  <h2 className="text-2xl font-display font-bold mb-6 text-white">
                    What to Expect
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-custom-primary/10 rounded-lg p-3 mr-4">
                        <CheckCircle className="w-6 h-6 text-custom-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1 text-white">Discover Your Goals</h3>
                        <p className="text-white/70">
                          We'll learn about your business objectives and the specific challenges
                          you're facing with your current technology setup.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-custom-primary/10 rounded-lg p-3 mr-4">
                        <CheckCircle className="w-6 h-6 text-custom-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1 text-white">Solution Exploration</h3>
                        <p className="text-white/70">
                          Our experts will provide initial ideas and approaches that could address your needs,
                          based on our experience with similar businesses.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-custom-primary/10 rounded-lg p-3 mr-4">
                        <CheckCircle className="w-6 h-6 text-custom-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1 text-white">Strategy Recommendation</h3>
                        <p className="text-white/70">
                          You'll receive a high-level roadmap for implementing technology solutions
                          that align with your business goals and budget.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-custom-primary/10 rounded-lg p-3 mr-4">
                        <CheckCircle className="w-6 h-6 text-custom-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1 text-white">Clear Next Steps</h3>
                        <p className="text-white/70">
                          You'll understand the potential timeline, investment, and process for
                          moving forward with Tech Krishiv as your technology partner.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <FadeInSection>
                    <div className="mt-8 p-4 bg-custom-light/5 rounded-lg border border-custom-primary/10">
                      <p className="text-center font-medium text-white">
                        "The consultation call helped us identify technology gaps we didn't even know we had.
                        Now our systems work together seamlessly."
                      </p>
                      <p className="text-center text-white/70 mt-2 text-sm">
                        — Vikas Bhati, Founder & CEO of TechKrishiv
                      </p>
                    </div>
                  </FadeInSection>
                </div>
              </FadeInSection>
              
              <FadeInSection>
                <div className="bg-custom-light/5 rounded-xl border border-custom-primary/10 p-8">
                  <h3 className="text-2xl font-display font-bold text-white mb-6">
                    Book Your Free Consultation
                  </h3>
                  
                  {success ? (
                    <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-6 text-center">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-white mb-2">Consultation Request Sent!</h4>
                      <p className="text-white/80">
                        Thank you for scheduling a consultation with Tech Krishiv. We've received your request and 
                        will confirm your appointment shortly via email.
                      </p>
                    </div>
                  ) : (
                    <form className="space-y-5" onSubmit={handleSubmit}>
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-white mb-1">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          className="w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-custom-primary/50"
                          placeholder="John Smith"
                          required
                          value={formData.name}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-white mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          className="w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-custom-primary/50"
                          placeholder="john@example.com"
                          required
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-white mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          className="w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-custom-primary/50"
                          placeholder="(123) 456-7890"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-white mb-1">
                          Company Name
                        </label>
                        <input
                          type="text"
                          id="company"
                          className="w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-custom-primary/50"
                          placeholder="Your Company"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-white mb-1">
                          Primary Service Interest
                        </label>
                        <select
                          id="service"
                          className="w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 text-white focus:outline-none focus:ring-2 focus:ring-custom-primary/50"
                          required
                          value={formData.service}
                          onChange={handleChange}
                        >
                          <option value="" disabled selected className="text-white bg-custom-dark">Select a service</option>
                          <option value="erp" className="text-white bg-custom-dark">ERP Solutions</option>
                          <option value="crm" className="text-white bg-custom-dark">CRM Implementation</option>
                          <option value="web" className="text-white bg-custom-dark">Web Development</option>
                          <option value="digital" className="text-white bg-custom-dark">Digital Marketing</option>
                          <option value="seo" className="text-white bg-custom-dark">SEO</option>
                          <option value="design" className="text-white bg-custom-dark">Graphic Design</option>
                          <option value="gmb" className="text-white bg-custom-dark">Google My Business</option>
                          <option value="software" className="text-white bg-custom-dark">Software Development</option>
                          <option value="mobile" className="text-white bg-custom-dark">Mobile Applications</option>
                          <option value="other" className="text-white bg-custom-dark">Other</option>
                        </select>
                      </div>
                      
                      <div>
                        <label htmlFor="date" className="block text-sm font-medium text-white mb-1">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          id="date"
                          className="custom-date-input w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 focus:outline-none focus:ring-2 focus:ring-custom-primary/50 text-white"
                          min={new Date().toISOString().split('T')[0]}
                          required
                          value={formData.date}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="time" className="block text-sm font-medium text-white mb-1">
                          Preferred Time
                        </label>
                        <select
                          id="time"
                          className="w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 text-white focus:outline-none focus:ring-2 focus:ring-custom-primary/50"
                          required
                          value={formData.time}
                          onChange={handleChange}
                        >
                          <option value="" disabled selected className="text-white bg-custom-dark">Select a time</option>
                          <option value="9:00" className="text-white bg-custom-dark">9:00 AM</option>
                          <option value="10:00" className="text-white bg-custom-dark">10:00 AM</option>
                          <option value="11:00" className="text-white bg-custom-dark">11:00 AM</option>
                          <option value="13:00" className="text-white bg-custom-dark">1:00 PM</option>
                          <option value="14:00" className="text-white bg-custom-dark">2:00 PM</option>
                          <option value="15:00" className="text-white bg-custom-dark">3:00 PM</option>
                          <option value="16:00" className="text-white bg-custom-dark">4:00 PM</option>
                        </select>
                      </div>
                      
                      <div>
                        <label htmlFor="timezone" className="block text-sm font-medium text-white mb-1">
                          Your Timezone
                        </label>
                        <select
                          id="timezone"
                          className="w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 text-white focus:outline-none focus:ring-2 focus:ring-custom-primary/50"
                          required
                          value={formData.timezone}
                          onChange={handleChange}
                        >
                          <option value="" disabled selected className="text-white bg-custom-dark">Select your timezone</option>
                          <option value="IST" className="text-white bg-custom-dark">(GMT+5:30) India Standard Time</option>
                          <option value="ET" className="text-white bg-custom-dark">(GMT-5:00) Eastern Time</option>
                          <option value="CT" className="text-white bg-custom-dark">(GMT-6:00) Central Time</option>
                          <option value="MT" className="text-white bg-custom-dark">(GMT-7:00) Mountain Time</option>
                          <option value="PT" className="text-white bg-custom-dark">(GMT-8:00) Pacific Time</option>
                          <option value="GMT" className="text-white bg-custom-dark">(GMT+0:00) Greenwich Mean Time</option>
                          <option value="CET" className="text-white bg-custom-dark">(GMT+1:00) Central European Time</option>
                          <option value="EET" className="text-white bg-custom-dark">(GMT+2:00) Eastern European Time</option>
                          <option value="CST" className="text-white bg-custom-dark">(GMT+8:00) China Standard Time</option>
                          <option value="JST" className="text-white bg-custom-dark">(GMT+9:00) Japan Standard Time</option>
                          <option value="AEST" className="text-white bg-custom-dark">(GMT+10:00) Australian Eastern Time</option>
                        </select>
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-white mb-1">
                          What are your main business challenges?
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          className="w-full px-4 py-3 rounded-lg bg-custom-light/10 border border-custom-primary/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-custom-primary/50"
                          placeholder="Please briefly describe what you'd like to discuss during our call..."
                          value={formData.message}
                          onChange={handleChange}
                        ></textarea>
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full py-6" 
                        disabled={loading}
                      >
                        {loading ? 'Sending...' : 'Schedule My Consultation'}
                      </Button>
                      
                      <p className="text-xs text-center text-white/60">
                        By submitting this form, you agree to our privacy policy. We'll confirm your appointment by email.
                      </p>
                    </form>
                  )}
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ConsultationPage;