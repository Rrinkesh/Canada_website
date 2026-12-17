import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollNavigator from '../components/ScrollNavigator';
import { 
  BarChart3, 
  Globe, 
  Code, 
  LineChart, 
  Search, 
  Smartphone,
  CheckCircle2,
  ArrowRight,
  Paintbrush,
  MapPin
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { serviceData } from '../data/services';
import { Image } from '../components/ui/image';
import { FadeInSection } from '../components/ui/fade-in-section';

const serviceDetails = {
  'erp-solutions': {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "ERP Solutions",
    description: "Streamline your operations with integrated enterprise resource planning systems.",
    longDescription: "Our ERP solutions are designed to help businesses optimize their operations, improve efficiency, and make data-driven decisions. We provide end-to-end implementation, customization, and support services to ensure your ERP system aligns perfectly with your business needs.",
    features: [
      "Centralized business process management",
      "Real-time analytics and reporting",
      "Inventory and supply chain management",
      "Financial management and accounting",
      "Human resource management",
      "Customer relationship management integration"
    ],
    benefits: [
      "Improved operational efficiency",
      "Better decision-making with real-time data",
      "Reduced operational costs",
      "Enhanced customer satisfaction",
      "Streamlined business processes",
      "Increased productivity"
    ],
    process: [
      {
        title: "Analysis",
        description: "We analyze your current business processes and identify areas for improvement."
      },
      {
        title: "Design",
        description: "Our team designs a customized ERP solution that meets your specific requirements."
      },
      {
        title: "Implementation",
        description: "We implement the solution with minimal disruption to your operations."
      },
      {
        title: "Training",
        description: "Comprehensive training for your team to ensure smooth adoption."
      }
    ]
  },
  'crm-implementation': {
    icon: <LineChart className="w-8 h-8" />,
    title: "CRM Implementation",
    description: "Build stronger customer relationships and boost sales with tailored CRM solutions.",
    longDescription: "Our CRM implementation services help businesses manage and improve their customer relationships effectively. We provide customized solutions that streamline your sales process, enhance customer service, and drive growth.",
    features: [
      "Contact and lead management",
      "Sales pipeline tracking",
      "Customer service automation",
      "Email marketing integration",
      "Analytics and reporting",
      "Mobile accessibility"
    ],
    benefits: [
      "Improved customer retention",
      "Increased sales efficiency",
      "Better customer insights",
      "Enhanced team collaboration",
      "Automated workflows",
      "Data-driven decision making"
    ],
    process: [
      {
        title: "Discovery",
        description: "Understanding your customer relationship management needs."
      },
      {
        title: "Configuration",
        description: "Setting up and customizing the CRM to match your workflow."
      },
      {
        title: "Integration",
        description: "Connecting with your existing tools and systems."
      },
      {
        title: "Support",
        description: "Ongoing support and optimization services."
      }
    ]
  },
  'web-development': {
    icon: <Globe className="w-8 h-8" />,
    title: "Web Development",
    description: "Create engaging, responsive websites that convert visitors into customers.",
    longDescription: "Our web development services focus on creating modern, responsive, and high-performing websites that help businesses establish a strong online presence and achieve their digital goals.",
    features: [
      "Responsive design",
      "Custom functionality",
      "Content management systems",
      "E-commerce integration",
      "Performance optimization",
      "Security implementation"
    ],
    benefits: [
      "Increased online visibility",
      "Better user experience",
      "Higher conversion rates",
      "Mobile-friendly design",
      "Fast loading speeds",
      "Secure transactions"
    ],
    process: [
      {
        title: "Planning",
        description: "Defining project scope and technical requirements."
      },
      {
        title: "Design",
        description: "Creating user-friendly and attractive interfaces."
      },
      {
        title: "Development",
        description: "Building the website with modern technologies."
      },
      {
        title: "Launch",
        description: "Testing and deploying your website."
      }
    ]
  },
  'mobile-applications': {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Mobile Applications",
    description: "Expand your reach with native and cross-platform mobile applications.",
    longDescription: "We develop high-quality mobile applications that help businesses engage with their customers on iOS and Android platforms. Our solutions are built with the latest technologies and best practices.",
    features: [
      "Native iOS and Android apps",
      "Cross-platform development",
      "UI/UX design",
      "Push notifications",
      "Offline functionality",
      "Analytics integration"
    ],
    benefits: [
      "Increased customer engagement",
      "Broader market reach",
      "Enhanced user experience",
      "Better brand recognition",
      "Improved customer service",
      "Real-time updates"
    ],
    process: [
      {
        title: "Strategy",
        description: "Defining app features and user journey."
      },
      {
        title: "Design",
        description: "Creating intuitive and attractive UI/UX."
      },
      {
        title: "Development",
        description: "Building the app with robust architecture."
      },
      {
        title: "Testing",
        description: "Ensuring quality and performance."
      }
    ]
  },
  'software-development': {
    icon: <Code className="w-8 h-8" />,
    title: "Software Development",
    description: "Custom software solutions designed to address your specific business challenges.",
    longDescription: "We create custom software solutions that help businesses automate processes, improve efficiency, and stay competitive in the digital age. Our development process ensures high-quality, scalable, and maintainable software.",
    features: [
      "Custom software development",
      "Legacy system modernization",
      "API development",
      "Cloud solutions",
      "Database design",
      "Testing and QA"
    ],
    benefits: [
      "Improved efficiency",
      "Reduced operational costs",
      "Competitive advantage",
      "Scalable solutions",
      "Enhanced security",
      "Better integration"
    ],
    process: [
      {
        title: "Requirements",
        description: "Gathering and analyzing your needs."
      },
      {
        title: "Architecture",
        description: "Designing scalable system architecture."
      },
      {
        title: "Development",
        description: "Building your custom solution."
      },
      {
        title: "Deployment",
        description: "Implementing and maintaining the system."
      }
    ]
  },
  'seo-digital-marketing': {
    icon: <Search className="w-8 h-8" />,
    title: "SEO & Digital Marketing",
    description: "Drive targeted traffic and increase your online visibility in search results.",
    longDescription: "Our SEO and digital marketing services help businesses improve their online presence, attract qualified leads, and achieve sustainable growth through data-driven strategies.",
    features: [
      "Keyword research and optimization",
      "Content strategy",
      "Link building",
      "Technical SEO",
      "Analytics and reporting",
      "Local SEO"
    ],
    benefits: [
      "Increased organic traffic",
      "Better search rankings",
      "Higher conversion rates",
      "Improved ROI",
      "Brand awareness",
      "Targeted audience reach"
    ],
    process: [
      {
        title: "Audit",
        description: "Analyzing current performance and opportunities."
      },
      {
        title: "Strategy",
        description: "Developing comprehensive marketing plans."
      },
      {
        title: "Implementation",
        description: "Executing optimizations and campaigns."
      },
      {
        title: "Monitoring",
        description: "Tracking and improving results."
      }
    ]
  },
  'graphic-design': {
    icon: <Paintbrush className="w-8 h-8" />,
    title: "Graphic Design",
    description: "Create stunning visual content that captures your brand's essence.",
    longDescription: "Our graphic design services help businesses create compelling visual content that communicates their brand message effectively. From logos to marketing materials, we deliver designs that make lasting impressions.",
    features: [
      "Logo and brand identity design",
      "Marketing and promotional materials",
      "Social media graphics",
      "Print design and packaging",
      "Website and UI design assets",
      "Infographics and data visualization"
    ],
    benefits: [
      "Strong brand recognition",
      "Professional brand image",
      "Consistent visual communication",
      "Increased engagement",
      "Better marketing results",
      "Stand out from competition"
    ],
    process: [
      {
        title: "Discovery",
        description: "Understanding your brand and design requirements."
      },
      {
        title: "Concept",
        description: "Creating initial design concepts and ideas."
      },
      {
        title: "Refinement",
        description: "Refining designs based on feedback."
      },
      {
        title: "Delivery",
        description: "Providing final files in all required formats."
      }
    ]
  },
  'google-my-business': {
    icon: <MapPin className="w-8 h-8" />,
    title: "Google My Business",
    description: "Optimize your local presence and attract more customers through Google.",
    longDescription: "Our Google My Business optimization services help local businesses improve their visibility in Google Search and Maps, attract more customers, and manage their online reputation effectively.",
    features: [
      "Profile optimization",
      "Local SEO enhancement",
      "Review management",
      "Post scheduling and management",
      "Photo and video optimization",
      "Analytics and insights tracking"
    ],
    benefits: [
      "Increased local visibility",
      "Better customer engagement",
      "Improved search rankings",
      "Enhanced brand credibility",
      "More customer reviews",
      "Higher conversion rates"
    ],
    process: [
      {
        title: "Setup",
        description: "Creating or claiming your GMB listing."
      },
      {
        title: "Optimization",
        description: "Optimizing all profile elements."
      },
      {
        title: "Management",
        description: "Regular updates and content posting."
      },
      {
        title: "Monitoring",
        description: "Tracking performance and managing reviews."
      }
    ]
  }
};

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const [service, setService] = React.useState(null);
  
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Service Details - Tech Krishiv";
    
    // Find the matching service
    const currentService = serviceData.find(s => s.slug === slug);
    if (currentService) {
      setService(currentService);
    }
  }, [slug]);
  
  if (!service) {
    return (
      <div className="min-h-screen bg-custom-dark">
        <Navbar />
        <ScrollNavigator />
        <div className="container-custom pt-32 pb-20 text-center">
          <FadeInSection>
            <h1 className="text-3xl font-display font-bold mb-4 text-white">Service Not Found</h1>
            <p className="mb-8 text-white/70">The service you're looking for doesn't exist or has been moved.</p>
            <Button asChild>
              <Link to="/">Return to Homepage</Link>
            </Button>
          </FadeInSection>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-custom-dark">
      <Navbar />
      <ScrollNavigator />
      
      <main className="pt-28 md:pt-32">
        <div className="container-custom">
          <FadeInSection>
            <Link to="/#services" className="inline-flex items-center text-custom-primary hover:text-custom-secondary transition-colors mb-8">
              <ArrowRight className="w-4 h-4 mr-2" />
              Back to All Services
            </Link>
          </FadeInSection>
          
          <div className="bg-custom-light/5 rounded-2xl overflow-hidden border border-custom-primary/10">
            <div className="relative h-80">
              <Image 
                src={service.bannerImage} 
                alt={service.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-custom-dark to-transparent"></div>
              <FadeInSection>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="w-16 h-16 bg-custom-light/10 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-custom-primary">{serviceDetails[slug]?.icon}</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                    {serviceDetails[slug]?.title}
                  </h1>
                  <p className="text-white/70 text-xl">
                    {serviceDetails[slug]?.description}
                  </p>
                </div>
              </FadeInSection>
            </div>
            
            <div className="p-8 md:p-12">
              <div className="prose prose-lg prose-invert max-w-none">
                <FadeInSection>
                  <h2 className="text-2xl font-display font-bold mb-4 text-white">Overview</h2>
                  <p className="text-lg text-white/70 mb-8">
                    {serviceDetails[slug]?.longDescription}
                  </p>
                </FadeInSection>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <FadeInSection delay={0.2}>
                    <div>
                      <h3 className="text-xl font-display font-bold mb-4 text-white">Key Features</h3>
                      <ul className="space-y-3">
                        {serviceDetails[slug]?.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle2 className="w-5 h-5 text-custom-primary mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-white/70">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeInSection>
                  
                  <FadeInSection delay={0.4}>
                    <div>
                      <h3 className="text-xl font-display font-bold mb-4 text-white">Benefits</h3>
                      <ul className="space-y-3">
                        {serviceDetails[slug]?.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle2 className="w-5 h-5 text-custom-primary mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-white/70">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeInSection>
                </div>
                
                <FadeInSection>
                  <h2 className="text-2xl font-display font-bold mb-4 text-white">Our Approach</h2>
                  <p className="text-lg text-white/70 mb-6">
                    {serviceDetails[slug]?.longDescription}
                  </p>
                </FadeInSection>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  {serviceDetails[slug]?.process.map((step, index) => (
                    <FadeInSection key={index} delay={index * 0.2}>
                      <div className="bg-custom-light/5 p-6 rounded-xl border border-custom-primary/10 hover:border-custom-primary/30 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-custom-primary/10 text-custom-primary flex items-center justify-center font-bold mb-4">
                          {index + 1}
                        </div>
                        <h4 className="text-lg font-bold mb-2 text-white">{step.title}</h4>
                        <p className="text-white/70 text-sm">{step.description}</p>
                      </div>
                    </FadeInSection>
                  ))}
                </div>
                
                <FadeInSection>
                  <h2 className="text-2xl font-display font-bold mb-4 text-white">Why Choose Tech Krishiv for {service.title}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                    {service.whyChooseUs.map((reason, index) => (
                      <FadeInSection key={index} delay={index * 0.1}>
                        <div className="flex items-start bg-custom-light/5 p-4 rounded-lg border border-custom-primary/10 hover:border-custom-primary/30 transition-colors">
                          <CheckCircle2 className="w-5 h-5 text-custom-primary mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-white/70">{reason}</span>
                        </div>
                      </FadeInSection>
                    ))}
                  </div>
                </FadeInSection>
                
                {service.faq.length > 0 && (
                  <FadeInSection>
                    <h2 className="text-2xl font-display font-bold mb-4 text-white">Frequently Asked Questions</h2>
                    <div className="space-y-6 mb-12">
                      {service.faq.map((item, index) => (
                        <FadeInSection key={index} delay={index * 0.1}>
                          <div className="bg-custom-light/5 p-6 rounded-xl border border-custom-primary/10 hover:border-custom-primary/30 transition-colors">
                            <h4 className="text-lg font-bold mb-2 text-white">{item.question}</h4>
                            <p className="text-white/70">{item.answer}</p>
                          </div>
                        </FadeInSection>
                      ))}
                    </div>
                  </FadeInSection>
                )}
                
                {service.relatedCaseStudy && (
                  <FadeInSection>
                    <div className="bg-custom-light/5 p-6 rounded-xl border border-custom-primary/10 hover:border-custom-primary/30 transition-colors mb-12">
                      <h3 className="text-xl font-display font-bold mb-4 text-white">Related Case Study</h3>
                      <div className="flex flex-col md:flex-row items-start gap-6">
                        <div className="md:w-1/3">
                          <div className="relative rounded-lg overflow-hidden" style={{ height: '200px' }}>
                            <Image 
                              src={service.relatedCaseStudy.image} 
                              alt={service.relatedCaseStudy.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div className="md:w-2/3">
                          <h4 className="text-lg font-bold mb-2 text-white">{service.relatedCaseStudy.title}</h4>
                          <p className="text-white/70 mb-4">{service.relatedCaseStudy.description}</p>
                          <Button variant="outline" asChild>
                            <Link to={`/case-studies/${service.relatedCaseStudy.id}`}>
                              Read Case Study
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </FadeInSection>
                )}
              </div>
              
              <FadeInSection>
                <div className="bg-gradient-to-br from-custom-primary to-custom-secondary p-8 rounded-xl mt-12">
                  <h2 className="text-2xl font-display font-bold mb-4 text-center text-white">Ready to Transform Your Business?</h2>
                  <p className="text-center text-lg text-white/90 max-w-2xl mx-auto mb-8">
                    Let's discuss how our {service.title.toLowerCase()} solutions can help you achieve your business goals.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button className="bg-white text-custom-primary hover:bg-white/90 hover:text-custom-secondary transition-colors group" asChild>
                      <Link to="/consultation">
                        Book a Free Consultation
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </FadeInSection>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ServiceDetailPage;