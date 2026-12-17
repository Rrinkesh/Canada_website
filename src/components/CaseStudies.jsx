import React, { useState } from 'react';
import { ArrowRight, BarChart, TrendingUp, Users } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';

const caseStudiesData = [{
  id: "ecommerce",
  title: "E-commerce Growth",
  company: "RetailBoost",
  category: "E-commerce",
  image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=75&w=1080",
  description: "Transformed an underperforming online store into a high-converting e-commerce platform with integrated inventory management.",
  results: [{
    icon: <TrendingUp />,
    stat: "153%",
    text: "increase in conversion rate"
  }, {
    icon: <Users />,
    stat: "10,000+",
    text: "new customers within 3 months"
  }, {
    icon: <BarChart />,
    stat: "68%",
    text: "reduction in cart abandonment"
  }],
  challenge: "The client was struggling with an outdated e-commerce platform that had poor mobile responsiveness, slow loading times, and a complex checkout process leading to high cart abandonment rates.",
  solution: "We implemented a complete redesign with a mobile-first approach, optimized site performance, simplified the checkout process, and integrated their inventory management system with the online store."
}, {
  id: "saas",
  title: "SaaS Platform Launch",
  company: "TaskFlow",
  category: "SaaS",
  image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=75&w=1080",
  description: "Developed and launched a project management SaaS application with custom features and a scalable architecture.",
  results: [{
    icon: <TrendingUp />,
    stat: "2,500+",
    text: "users in first month"
  }, {
    icon: <Users />,
    stat: "92%",
    text: "user satisfaction rating"
  }, {
    icon: <BarChart />,
    stat: "46%",
    text: "faster project completion"
  }],
  challenge: "The startup needed to bring their innovative project management concept to market quickly while ensuring the platform could scale with rapid user growth and handle complex workflows.",
  solution: "We built a custom SaaS platform with React and Node.js, implemented real-time collaboration features, and created a flexible architecture that could easily scale with increasing users and data."
}, {
  id: "local",
  title: "Local Business Visibility",
  company: "PetCare Plus",
  category: "Local Business",
  image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=75&w=1080",
  description: "Revitalized a local pet care business with a complete digital presence overhaul and local SEO campaign.",
  results: [{
    icon: <TrendingUp />,
    stat: "325%",
    text: "increase in organic traffic"
  }, {
    icon: <Users />,
    stat: "200+",
    text: "new monthly appointments"
  }, {
    icon: <BarChart />,
    stat: "Top 3",
    text: "Google ranking for key services"
  }],
  challenge: "This established local business was losing market share to new competitors with stronger online presence, despite having superior services and experienced staff.",
  solution: "We implemented a comprehensive digital strategy including a new mobile-responsive website, Google My Business optimization, local SEO, and a review management system to highlight their excellent customer service."
}];

const CaseStudies = () => {
  const [activeTab, setActiveTab] = useState("ecommerce");

  return (
    <section className="py-20 bg-custom-dark " id="case-studies">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-custom-light/10 rounded-full px-4 py-1.5 mb-4">
            <div className="w-2 h-2 rounded-full bg-custom-primary mr-2"></div>
            <span className="text-sm font-medium text-white">Success Stories</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Real Results, Real Impact
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            See how we've helped businesses like yours achieve their goals through innovative technology solutions.
          </p>
        </div>

        <Tabs defaultValue="ecommerce" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 max-w-xl mx-auto bg-custom-light border mb-8 ">
            <TabsTrigger value="ecommerce" >E-commerce</TabsTrigger>
            <TabsTrigger value="saas">SaaS Platform</TabsTrigger>
            <TabsTrigger value="local">Local Business</TabsTrigger>
          </TabsList>
          
          {caseStudiesData.map(study => (
            <TabsContent key={study.id} value={study.id} className="opacity-0 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="bg-black/20 p-2 rounded-xl border border-custom-primary/10">
                  <div className="relative rounded-lg overflow-hidden" style={{ height: '400px' }}>
                    <Image 
                      src={study.image} 
                      alt={study.title}
                      fill
                      className="rounded-lg"
                    />
                  </div>
                </div>
                
                <div className="space-y-6">
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
                    {study.title}
                  </h3>
                  
                  <p className="text-white/70">
                    {study.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {study.results.map((result, index) => (
                      <div key={index} className="bg-custom-light/10 rounded-xl p-4">
                        <div className="text-custom-primary mb-2">
                          {result.icon}
                        </div>
                        <div className="text-2xl font-bold text-white mb-1">
                          {result.stat}
                        </div>
                        <div className="text-sm text-white/70">
                          {result.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-4">
                    <Button variant="outline" asChild>
                      <Link to={`/case-studies/${study.id}`} className="group">
                        Read Full Case Study
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
        
        <div className="text-center mt-12">
          <Button asChild>
            <Link to="/case-studies" className="group">
              View All Case Studies
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;