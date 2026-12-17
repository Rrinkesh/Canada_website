
import { BarChart, TrendingUp, Users } from 'lucide-react';
import React from 'react';

export const caseStudiesData = [
  {
    id: "ecommerce",
    title: "E-commerce Growth",
    company: "RetailBoost",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Transformed an underperforming online store into a high-converting e-commerce platform with integrated inventory management.",
    results: [
      { icon: React.createElement(TrendingUp), stat: "153%", text: "increase in conversion rate" },
      { icon: React.createElement(Users), stat: "10,000+", text: "new customers within 3 months" },
      { icon: React.createElement(BarChart), stat: "68%", text: "reduction in cart abandonment" },
    ],
    challenge: "The client was struggling with an outdated e-commerce platform that had poor mobile responsiveness, slow loading times, and a complex checkout process leading to high cart abandonment rates.",
    solution: "We implemented a complete redesign with a mobile-first approach, optimized site performance, simplified the checkout process, and integrated their inventory management system with the online store.",
    fullContent: "Our team of UX researchers first conducted a comprehensive analysis of the user journey, identifying key friction points in the checkout process. We then redesigned the entire user experience with a focus on mobile devices, which accounted for 70% of their traffic. The new design featured a streamlined product discovery flow, prominently displayed product reviews, and a one-page checkout process. We also implemented advanced analytics tracking to provide ongoing optimization opportunities."
  },
  {
    id: "saas",
    title: "SaaS Platform Launch",
    company: "TaskFlow",
    category: "SaaS",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Developed and launched a project management SaaS application with custom features and a scalable architecture.",
    results: [
      { icon: React.createElement(TrendingUp), stat: "2,500+", text: "users in first month" },
      { icon: React.createElement(Users), stat: "92%", text: "user satisfaction rating" },
      { icon: React.createElement(BarChart), stat: "46%", text: "faster project completion" },
    ],
    challenge: "The startup needed to bring their innovative project management concept to market quickly while ensuring the platform could scale with rapid user growth and handle complex workflows.",
    solution: "We built a custom SaaS platform with React and Node.js, implemented real-time collaboration features, and created a flexible architecture that could easily scale with increasing users and data.",
    fullContent: "Starting with an in-depth workshop to understand the core value proposition, we designed a user-centric interface that balanced powerful features with ease of use. The application was built using a microservices architecture to ensure individual components could scale independently based on demand. We implemented WebSocket technology for real-time updates across user dashboards and incorporated comprehensive analytics to help the client understand user behavior patterns."
  },
  {
    id: "local",
    title: "Local Business Visibility",
    company: "PetCare Plus",
    category: "Local Business",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Revitalized a local pet care business with a complete digital presence overhaul and local SEO campaign.",
    results: [
      { icon: React.createElement(TrendingUp), stat: "325%", text: "increase in organic traffic" },
      { icon: React.createElement(Users), stat: "200+", text: "new monthly appointments" },
      { icon: React.createElement(BarChart), stat: "Top 3", text: "Google ranking for key services" },
    ],
    challenge: "This established local business was losing market share to new competitors with stronger online presence, despite having superior services and experienced staff.",
    solution: "We implemented a comprehensive digital strategy including a new mobile-responsive website, Google My Business optimization, local SEO, and a review management system to highlight their excellent customer service.",
    fullContent: "Our local SEO strategy began with thorough keyword research focused specifically on the geographic area and pet care services. We developed a content strategy that highlighted the business's unique selling points and longstanding community presence. The Google My Business profile was fully optimized with regular posts, accurate business information, and a photo strategy. We also implemented a review solicitation system that encouraged satisfied customers to share their experiences online, quickly building social proof that boosted visibility in local search results."
  },
  {
    id: "healthcare",
    title: "Healthcare Provider App",
    company: "MediConnect",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Created a secure, HIPAA-compliant mobile application connecting patients with healthcare providers for virtual consultations.",
    results: [
      { icon: React.createElement(TrendingUp), stat: "83%", text: "reduction in missed appointments" },
      { icon: React.createElement(Users), stat: "4,300+", text: "monthly active users" },
      { icon: React.createElement(BarChart), stat: "91%", text: "patient satisfaction rate" },
    ],
    challenge: "The healthcare provider needed a secure, compliant solution that would allow patients to book appointments, conduct virtual consultations, and access their medical records from their mobile devices.",
    solution: "We developed a custom mobile application with end-to-end encryption, secure authentication, and seamless integration with their existing electronic health record (EHR) system.",
    fullContent: "Security and compliance were the primary considerations throughout the development process. We implemented multi-factor authentication, end-to-end encryption for all patient communications, and detailed audit logging to ensure HIPAA compliance. The application was built with React Native to ensure consistent experience across iOS and Android platforms while allowing for rapid development cycles. The virtual consultation feature included high-quality video streaming with fallback options for users with limited bandwidth."
  },
  {
    id: "manufacturing",
    title: "Manufacturing ERP Integration",
    company: "PrecisionCraft",
    category: "Manufacturing",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Streamlined operations for a mid-sized manufacturer by integrating disparate systems into a unified ERP solution.",
    results: [
      { icon: React.createElement(TrendingUp), stat: "42%", text: "reduction in operational costs" },
      { icon: React.createElement(Users), stat: "28%", text: "increase in production capacity" },
      { icon: React.createElement(BarChart), stat: "99.7%", text: "inventory accuracy achieved" },
    ],
    challenge: "The manufacturing company was struggling with inefficient workflows due to disconnected legacy systems for inventory management, production planning, and order processing.",
    solution: "We implemented a customized ERP solution that integrated all business processes, automated repetitive tasks, and provided real-time analytics for decision-making.",
    fullContent: "After a thorough audit of existing systems and workflows, we selected an ERP platform that could be customized to the company's specific manufacturing processes. We developed custom modules for their specialized production tracking needs and created data migration strategies to ensure a smooth transition from legacy systems. The implementation included a phased rollout approach to minimize disruption to ongoing operations, with comprehensive training for staff at each phase."
  },
  {
    id: "education",
    title: "EdTech Learning Platform",
    company: "EduVision",
    category: "Education",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Developed an interactive learning platform for K-12 students with personalized learning paths and progress tracking.",
    results: [
      { icon: React.createElement(TrendingUp), stat: "87%", text: "student engagement increase" },
      { icon: React.createElement(Users), stat: "12,000+", text: "active student users" },
      { icon: React.createElement(BarChart), stat: "22%", text: "improvement in test scores" },
    ],
    challenge: "The education company needed a scalable platform that could deliver personalized learning experiences to students while providing teachers with actionable insights about student progress.",
    solution: "We created a comprehensive learning platform with adaptive content delivery, interactive exercises, real-time progress tracking, and detailed analytics for educators.",
    fullContent: "The platform's architecture was designed around a sophisticated learning algorithm that adapted content difficulty based on individual student performance. We incorporated gamification elements to boost engagement and built robust analytics dashboards for teachers to identify struggling students. The solution included an offline mode for students with limited internet access and integration capabilities with popular learning management systems already in use at schools."
  }
];
