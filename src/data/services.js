
import { BarChart3, LineChart, Globe, Search, PenTool, MapPin, Code, Smartphone } from 'lucide-react';
import React from 'react';

export const serviceData = [
  {
    slug: "erp-solutions",
    title: "ERP Solutions",
    tagline: "Streamline Your Business Operations",
    icon: React.createElement(BarChart3, { className: "w-8 h-8" }),
    bannerImage: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Our Enterprise Resource Planning (ERP) solutions integrate all aspects of your business operations into a unified system. From inventory management to accounting, human resources to customer relations, our customized ERP implementations help startups and small businesses operate more efficiently and make data-driven decisions.",
    features: [
      "Integrated modules for accounting, inventory, HR, and more",
      "Real-time data analytics and reporting dashboards",
      "Cloud-based deployment with secure remote access",
      "Mobile applications for management on the go",
      "API integration with third-party services and applications",
      "Custom workflows tailored to your business processes"
    ],
    benefits: [
      "Eliminate data silos and duplicate entry across departments",
      "Gain real-time visibility into business performance",
      "Automate manual processes and reduce operational costs",
      "Improve decision-making with accurate, up-to-date information",
      "Scale your business without proportionally increasing overhead",
      "Enhance customer satisfaction through faster response times"
    ],
    approach: "We begin with a thorough analysis of your current workflows and pain points. Our team then designs a tailored ERP solution that addresses your specific challenges while planning for your future growth. We implement the system in phases to minimize disruption and provide comprehensive training to ensure adoption across your organization.",
    processSteps: [
      {
        title: "Discovery & Analysis",
        description: "We analyze your current systems, workflows, and pain points to understand your specific requirements."
      },
      {
        title: "Solution Design",
        description: "Our team designs a customized ERP architecture that addresses your needs and integrates with existing systems."
      },
      {
        title: "Implementation",
        description: "We deploy the solution in phases, with careful data migration and minimal disruption to operations."
      },
      {
        title: "Training & Support",
        description: "Comprehensive training for your team and ongoing support to ensure successful adoption and utilization."
      },
      {
        title: "Optimization",
        description: "Continuous improvement and optimization based on usage patterns and evolving business needs."
      }
    ],
    whyChooseUs: [
      "Expertise in small business and startup ERP implementation",
      "Focus on user adoption and practical business outcomes",
      "Flexible pricing models designed for growing businesses",
      "Ongoing support and maintenance with rapid response times",
      "Experience across multiple industries and business models",
      "Integration capabilities with both legacy and modern systems"
    ],
    faq: [
      {
        question: "How long does it typically take to implement an ERP system?",
        answer: "Implementation timeframes vary based on the complexity of your business and scope of the project. For small businesses, basic implementations can be completed in 4-8 weeks, while more comprehensive solutions may take 3-6 months."
      },
      {
        question: "Can we start with just a few modules and add more later?",
        answer: "Absolutely. We recommend a phased approach for most small businesses, starting with core functionalities that address your most pressing needs, then expanding as your team adapts and your business grows."
      },
      {
        question: "How disruptive will the implementation be to our day-to-day operations?",
        answer: "Our implementation methodology is designed to minimize disruption. We typically run systems in parallel during transition periods and schedule training and cutover activities during your less busy periods."
      }
    ],
    relatedCaseStudy: {
      id: "manufacturing",
      title: "Manufacturing ERP Integration for PrecisionCraft",
      description: "We helped a mid-sized manufacturer integrate disparate systems into a unified ERP solution, reducing operational costs by 42% and increasing production capacity by 28%.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  },
  {
    slug: "crm-implementation",
    title: "CRM Implementation",
    tagline: "Build Stronger Customer Relationships",
    icon: React.createElement(LineChart, { className: "w-8 h-8" }),
    bannerImage: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Our Customer Relationship Management (CRM) implementations help businesses streamline sales processes, improve customer service, and boost retention rates. We customize leading CRM platforms to align with your unique sales methodology and customer journey, providing actionable insights that drive growth.",
    features: [
      "Contact and lead management with automated scoring",
      "Sales pipeline tracking and forecasting",
      "Email integration and template management",
      "Customer service and support ticket tracking",
      "Marketing campaign management and analytics",
      "Custom dashboards and reporting"
    ],
    benefits: [
      "Increase sales conversion rates with better lead tracking",
      "Improve customer retention through proactive relationship management",
      "Enhance team collaboration and information sharing",
      "Create personalized customer experiences at scale",
      "Optimize marketing spend based on attribution data",
      "Identify cross-selling and upselling opportunities"
    ],
    approach: "We start by mapping your customer journey and sales process to identify key touchpoints and opportunities for improvement. Our team then configures the CRM to support these processes, integrates it with your existing tools, and provides training to ensure your team can leverage its full capabilities.",
    processSteps: [
      {
        title: "Process Mapping",
        description: "We document your sales and customer service processes to ensure the CRM supports your unique workflows."
      },
      {
        title: "Platform Selection",
        description: "Based on your requirements, we help you select and customize the right CRM platform for your business."
      },
      {
        title: "Data Migration",
        description: "We securely transfer your existing customer data, ensuring clean, deduplicated records in the new system."
      },
      {
        title: "Integration",
        description: "Connect your CRM with email, marketing tools, and other business systems for seamless information flow."
      },
      {
        title: "Training & Adoption",
        description: "Comprehensive training and adoption strategies to ensure your team embraces and utilizes the new system."
      }
    ],
    whyChooseUs: [
      "Experience with multiple CRM platforms (Salesforce, HubSpot, Zoho, etc.)",
      "Focus on business outcomes, not just technical implementation",
      "Phased implementation approach for better user adoption",
      "Custom reporting and dashboard creation",
      "Integration expertise with marketing and accounting systems",
      "Ongoing support and optimization services"
    ],
    faq: [
      {
        question: "Which CRM platform do you recommend for small businesses?",
        answer: "The best platform depends on your specific needs, budget, and growth plans. We're platform-agnostic and can help you evaluate options ranging from HubSpot and Zoho to Salesforce and Microsoft Dynamics based on your requirements."
      },
      {
        question: "How do we ensure our team actually uses the new CRM?",
        answer: "User adoption is critical for CRM success. We address this through a combination of intuitive configuration, comprehensive training, clear demonstration of value to users, and management-led accountability measures."
      },
      {
        question: "Can our existing customer data be imported into the new system?",
        answer: "Yes, we handle the complete data migration process, including cleaning and deduplicating your existing customer records before importing them into the new CRM system."
      }
    ],
    relatedCaseStudy: {
      id: "local",
      title: "Local Business Visibility for PetCare Plus",
      description: "We implemented a CRM system that helped PetCare Plus track customer appointments and preferences, contributing to a 200+ increase in monthly appointments and a 325% boost in organic traffic.",
      image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  },
  {
    slug: "web-development",
    title: "Web Development",
    tagline: "Create a Powerful Online Presence",
    icon: React.createElement(Globe, { className: "w-8 h-8" }),
    bannerImage: "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Our web development services create engaging, responsive websites that convert visitors into customers. We combine stunning design with robust functionality to deliver websites that not only look professional but also drive business results through improved user experience and conversion optimization.",
    features: [
      "Responsive design for all device types and screen sizes",
      "Content management systems for easy updates (WordPress, Webflow, etc.)",
      "E-commerce capabilities with secure payment processing",
      "SEO-friendly architecture and performance optimization",
      "Custom web applications and interactive features",
      "Analytics integration for visitor tracking and behavior analysis"
    ],
    benefits: [
      "Establish a professional brand presence online",
      "Convert more visitors into leads or customers",
      "Improve search engine visibility and organic traffic",
      "Provide better user experience across all devices",
      "Reduce bounce rates with faster loading speeds",
      "Gain insights into visitor behavior and preferences"
    ],
    approach: "We follow a user-centered design process that begins with understanding your audience and business objectives. Our development approach emphasizes clean code, performance optimization, and scalable architecture that can grow with your business needs.",
    processSteps: [
      {
        title: "Discovery",
        description: "We learn about your business goals, target audience, and competitive landscape to inform the design strategy."
      },
      {
        title: "Design",
        description: "Create wireframes and visual designs that align with your brand and optimize for user experience and conversions."
      },
      {
        title: "Development",
        description: "Build your website with clean, efficient code that ensures fast loading times and cross-browser compatibility."
      },
      {
        title: "Content Integration",
        description: "Populate your site with optimized content and imagery that engages visitors and drives action."
      },
      {
        title: "Testing & Launch",
        description: "Comprehensive testing across devices and browsers, followed by a smooth launch and handover process."
      }
    ],
    whyChooseUs: [
      "Portfolio of successful websites across various industries",
      "Focus on conversion optimization, not just aesthetics",
      "Expertise in both design and technical development",
      "Performance-first approach for faster loading speeds",
      "SEO considerations built into the development process",
      "Ongoing maintenance and support options"
    ],
    faq: [
      {
        question: "How long does it take to build a new website?",
        answer: "A typical small business website takes 4-6 weeks from concept to launch. More complex sites with custom functionality may take 8-12 weeks. We provide a detailed timeline during the discovery phase."
      },
      {
        question: "Will I be able to update the website myself?",
        answer: "Yes, we build websites with user-friendly content management systems that allow you to easily update content, add pages, and make basic changes without technical knowledge."
      },
      {
        question: "Do you provide hosting and maintenance services?",
        answer: "We offer hosting solutions tailored to your website's needs and traffic expectations. We also provide ongoing maintenance packages to keep your site secure, updated, and performing optimally."
      }
    ],
    relatedCaseStudy: {
      id: "ecommerce",
      title: "E-commerce Growth for RetailBoost",
      description: "We transformed an underperforming online store into a high-converting e-commerce platform, increasing conversion rates by 153% and reducing cart abandonment by 68%.",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  },
  {
    slug: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    tagline: "Drive Targeted Traffic and Growth",
    icon: React.createElement(Search, { className: "w-8 h-8" }),
    bannerImage: "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Our SEO and digital marketing services help you attract qualified leads, increase brand visibility, and drive conversions. We develop comprehensive strategies tailored to your business goals, combining search engine optimization, content marketing, paid advertising, and analytics to deliver measurable results.",
    features: [
      "Comprehensive SEO audits and competitive analysis",
      "Keyword research and content strategy development",
      "On-page and technical SEO optimization",
      "Link building and authority development",
      "PPC campaign management (Google Ads, Meta, etc.)",
      "Performance tracking and ROI reporting"
    ],
    benefits: [
      "Increase organic traffic from qualified prospects",
      "Improve search engine rankings for target keywords",
      "Enhance brand visibility in your industry",
      "Generate more leads and conversions from your website",
      "Optimize marketing spend with data-driven decisions",
      "Build long-term digital assets that provide ongoing value"
    ],
    approach: "We begin with a thorough analysis of your current digital presence, industry, and competition. Based on this research, we develop a tailored strategy that focuses on the channels and tactics that will deliver the highest ROI for your specific business goals.",
    processSteps: [
      {
        title: "Audit & Analysis",
        description: "Comprehensive evaluation of your current digital presence, competitor positioning, and market opportunities."
      },
      {
        title: "Strategy Development",
        description: "Creation of a customized marketing plan aligned with your business objectives and budget constraints."
      },
      {
        title: "Implementation",
        description: "Execution of SEO improvements, content creation, and digital advertising campaigns."
      },
      {
        title: "Monitoring & Optimization",
        description: "Continuous tracking of key metrics and iterative optimization to improve performance."
      },
      {
        title: "Reporting & Insights",
        description: "Regular reports on campaign performance and strategic recommendations for ongoing improvement."
      }
    ],
    whyChooseUs: [
      "Transparent reporting and communication",
      "Focus on business outcomes, not just traffic metrics",
      "Integrated approach across multiple marketing channels",
      "Experience across various industries and business types",
      "White-hat, sustainable strategies that build long-term value",
      "Data-driven decision making based on analytics"
    ],
    faq: [
      {
        question: "How long does it take to see results from SEO efforts?",
        answer: "SEO is a long-term strategy that typically begins showing measurable results within 3-6 months. The timeline varies based on your industry competition, website history, and current search presence. We provide regular progress updates throughout the process."
      },
      {
        question: "Do you guarantee first-page rankings?",
        answer: "We don't make specific ranking guarantees, as search results depend on many factors including Google's algorithms, competition, and your website's authority. However, we do guarantee transparent strategies focused on sustainable growth and measurable business outcomes."
      },
      {
        question: "What's your approach to content marketing?",
        answer: "Our content strategy begins with understanding your audience's information needs and search behavior. We then develop a content plan that addresses these needs while optimizing for relevant keywords, focusing on creating valuable resources that establish your expertise and attract qualified leads."
      }
    ],
    relatedCaseStudy: {
      id: "local",
      title: "Local Business Visibility for PetCare Plus",
      description: "Our SEO and digital marketing strategy helped a local pet care business achieve a 325% increase in organic traffic and secure top 3 Google rankings for key service-related keywords.",
      image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    tagline: "Create a Memorable Brand Identity",
    icon: React.createElement(PenTool, { className: "w-8 h-8" }),
    bannerImage: "https://images.unsplash.com/photo-1626785774573-4b799315345d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Our graphic design services help businesses create a consistent and professional visual identity across all touchpoints. From logo design and brand guidelines to marketing materials and digital assets, we craft visuals that communicate your brand values and resonate with your target audience.",
    features: [
      "Brand identity design and logo creation",
      "Visual brand guidelines and style documentation",
      "Marketing collateral (brochures, business cards, etc.)",
      "Digital assets for websites and social media",
      "Email and newsletter templates",
      "Packaging design and product graphics"
    ],
    benefits: [
      "Establish a professional, consistent brand presence",
      "Differentiate from competitors visually",
      "Build brand recognition and recall",
      "Communicate brand values through visual elements",
      "Create marketing materials that convert",
      "Develop a library of assets for ongoing use"
    ],
    approach: "We start by understanding your brand values, target audience, and business objectives. Our design process involves thorough research, concept development, and iterative refinement to ensure the final deliverables effectively communicate your brand story and meet your marketing goals.",
    processSteps: [
      {
        title: "Brand Discovery",
        description: "In-depth discussion to understand your brand values, personality, target audience, and competitive landscape."
      },
      {
        title: "Concept Development",
        description: "Creation of initial design concepts that align with your brand strategy and business objectives."
      },
      {
        title: "Feedback & Refinement",
        description: "Collaborative review process with iterations based on your feedback to perfect the designs."
      },
      {
        title: "Finalization",
        description: "Polishing of approved designs and preparation of final files in appropriate formats for various applications."
      },
      {
        title: "Brand Guidelines",
        description: "Development of comprehensive guidelines to ensure consistent application of your visual identity."
      }
    ],
    whyChooseUs: [
      "Strategic approach that aligns design with business goals",
      "Experience across diverse industries and brand styles",
      "Focus on design that drives action and conversions",
      "Comprehensive brand system development beyond just logos",
      "Print and digital expertise for consistent cross-media presence",
      "Practical, implementation-focused deliverables"
    ],
    faq: [
      {
        question: "Do I need a complete brand identity system or just a logo?",
        answer: "While a logo is a central element, a complete brand identity system (including color palette, typography, imagery style, etc.) ensures consistency across all touchpoints and creates a more professional, cohesive brand presence. We can tailor our approach based on your stage of business and priorities."
      },
      {
        question: "What files and formats will I receive for my logo and brand assets?",
        answer: "We provide comprehensive file packages that include both vector formats (AI, EPS, SVG) for scalable printing and standard formats (JPG, PNG) for digital use. We also include variations for different applications (full color, single color, reversed) and sizing contexts."
      },
      {
        question: "How involved will I be in the design process?",
        answer: "We believe in collaborative design that involves you at key stages. After the initial discovery, we present concepts for your feedback, refine based on your input, and finalize with your approval. The process is structured but flexible enough to incorporate your vision and preferences."
      }
    ],
    relatedCaseStudy: {
      id: "ecommerce",
      title: "E-commerce Growth for RetailBoost",
      description: "Our comprehensive rebrand for RetailBoost, including a new visual identity and product photography style, contributed to their 153% increase in conversion rate and reduced cart abandonment.",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  },
  {
    slug: "google-my-business",
    title: "Google My Business",
    tagline: "Dominate Local Search Results",
    icon: React.createElement(MapPin, { className: "w-8 h-8" }),
    bannerImage: "https://images.unsplash.com/photo-1569017388730-020b5f80a004?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Our Google My Business optimization services help local businesses improve visibility in local search results and Google Maps. We create and optimize your business profile, manage reviews, implement local SEO strategies, and leverage Google's features to attract nearby customers and drive foot traffic or local service inquiries.",
    features: [
      "Google Business Profile creation and verification",
      "Profile optimization with complete business information",
      "Photo and video content strategy implementation",
      "Review management and response system",
      "Regular posting and promotion updates",
      "Local SEO for improved map pack presence"
    ],
    benefits: [
      "Increase visibility in local search results and Google Maps",
      "Build trust with potential customers through reviews",
      "Drive more foot traffic and local inquiries",
      "Share timely updates and promotions with local customers",
      "Improve conversion rates from local searches",
      "Gain insights about how customers find and interact with your business"
    ],
    approach: "We implement a comprehensive local presence strategy centered around your Google Business Profile. Our process includes optimizing your profile information, creating a content calendar for posts, implementing a review management strategy, and aligning your local SEO efforts for maximum visibility in your service area.",
    processSteps: [
      {
        title: "Profile Audit & Verification",
        description: "We assess your current profile or create and verify a new listing to establish ownership and control."
      },
      {
        title: "Profile Optimization",
        description: "Complete all business information, add high-quality photos, and optimize descriptions with relevant keywords."
      },
      {
        title: "Review Strategy",
        description: "Implement a system for soliciting reviews and develop templates for prompt, effective responses."
      },
      {
        title: "Content Calendar",
        description: "Create a schedule of regular posts highlighting offers, events, and updates to keep your profile active."
      },
      {
        title: "Local SEO Alignment",
        description: "Ensure consistency between your website, Google profile, and other directory listings."
      }
    ],
    whyChooseUs: [
      "Specialized focus on local business visibility",
      "Experience with multi-location businesses",
      "Integrated approach that combines GMB with wider local SEO",
      "Proven track record of improving local search rankings",
      "Reputation management expertise for review handling",
      "Regular performance reporting and insights"
    ],
    faq: [
      {
        question: "How important is Google My Business for local businesses?",
        answer: "For local businesses, GMB is one of the most critical marketing assets. It often provides the first impression for potential customers and significantly influences whether they choose your business. A well-optimized profile can dramatically increase local visibility and customer inquiries."
      },
      {
        question: "How do you handle negative reviews?",
        answer: "We help you implement a systematic approach to all reviews, including negative ones. This includes timely, professional responses that acknowledge concerns, move resolution offline when appropriate, and demonstrate your commitment to customer satisfaction. When warranted, we also help with the process of disputing fraudulent reviews."
      },
      {
        question: "Can you help with Google Business Profile for multiple locations?",
        answer: "Yes, we specialize in managing Google profiles for businesses with multiple locations. We implement location-specific optimization while maintaining brand consistency, and can set up a streamlined management system for your team to maintain updates across all locations."
      }
    ],
    relatedCaseStudy: {
      id: "local",
      title: "Local Business Visibility for PetCare Plus",
      description: "Our comprehensive Google My Business strategy helped PetCare Plus achieve top 3 Google rankings for key services and generate 200+ new monthly appointments from local searches.",
      image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  },
  {
    slug: "software-development",
    title: "Software Development",
    tagline: "Custom Solutions for Unique Challenges",
    icon: React.createElement(Code, { className: "w-8 h-8" }),
    bannerImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Our custom software development services create tailored solutions that address your unique business challenges. We build scalable, secure applications that automate processes, improve operational efficiency, and provide competitive advantages through technology that perfectly fits your workflow and requirements.",
    features: [
      "Custom web and desktop application development",
      "Database design and development",
      "API development and third-party integrations",
      "Legacy system modernization",
      "Cloud-based solutions (AWS, Azure, Google Cloud)",
      "Automated testing and quality assurance"
    ],
    benefits: [
      "Streamline operations with tailor-made solutions",
      "Increase efficiency by automating manual processes",
      "Gain competitive advantage through proprietary technology",
      "Scale your business with software that grows with you",
      "Integrate disparate systems for seamless data flow",
      "Reduce long-term costs compared to off-the-shelf solutions"
    ],
    approach: "We follow an agile development methodology that emphasizes collaboration, iterative development, and continuous feedback. Our process includes thorough requirements gathering, prototype development, and regular demos to ensure the final product aligns perfectly with your business needs.",
    processSteps: [
      {
        title: "Requirements Analysis",
        description: "Detailed discovery sessions to understand your business processes, challenges, and objectives."
      },
      {
        title: "Solution Architecture",
        description: "Design of the technical architecture, database structure, and integration points."
      },
      {
        title: "Iterative Development",
        description: "Agile development process with sprint planning, regular demos, and continuous feedback."
      },
      {
        title: "Testing & QA",
        description: "Comprehensive testing, including automated tests, to ensure reliability and performance."
      },
      {
        title: "Deployment & Training",
        description: "Smooth deployment process and knowledge transfer to your team for effective utilization."
      }
    ],
    whyChooseUs: [
      "Experienced development team with diverse technical expertise",
      "Business-focused approach that prioritizes ROI",
      "Transparent development process with regular updates",
      "Emphasis on secure, maintainable, and scalable code",
      "Comprehensive documentation for future reference",
      "Ongoing support and maintenance options"
    ],
    faq: [
      {
        question: "How do you ensure the software will meet our specific business needs?",
        answer: "Our development process begins with thorough discovery sessions to understand your workflows, pain points, and objectives. We create detailed specifications and prototypes for your approval before development begins, and involve you in regular demos throughout the process to ensure alignment with your needs."
      },
      {
        question: "What technologies do you use for custom software development?",
        answer: "We're technology-agnostic and select the best tools for each project based on requirements, scalability needs, and long-term maintainability. Our expertise includes modern frameworks like React, Angular, Node.js, .NET Core, Python, and various database technologies, deployed on cloud platforms or on-premises depending on your needs."
      },
      {
        question: "What about future maintenance and updates?",
        answer: "We design our software with maintainability in mind and provide comprehensive documentation. After launch, we offer several support options, from as-needed assistance to regular maintenance contracts that include updates, security patches, and ongoing enhancements."
      }
    ],
    relatedCaseStudy: {
      id: "saas",
      title: "SaaS Platform Launch for TaskFlow",
      description: "We developed a custom project management platform with real-time collaboration features that achieved 92% user satisfaction and helped customers complete projects 46% faster.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  },
  {
    slug: "mobile-applications",
    title: "Mobile Applications",
    tagline: "Extend Your Reach with Custom Apps",
    icon: React.createElement(Smartphone, { className: "w-8 h-8" }),
    bannerImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Our mobile application development services create native and cross-platform apps that extend your business capabilities to smartphones and tablets. We design and develop intuitive, high-performance mobile experiences that engage users, streamline processes, and create new channels for customer interaction and revenue generation.",
    features: [
      "Native iOS and Android app development",
      "Cross-platform development (React Native, Flutter)",
      "Progressive Web Applications (PWAs)",
      "Offline functionality and data synchronization",
      "Push notification systems and engagement features",
      "Integration with device features (camera, GPS, etc.)"
    ],
    benefits: [
      "Reach customers on their preferred mobile devices",
      "Create new channels for engagement and revenue",
      "Improve user experience with mobile-optimized interfaces",
      "Enable offline access to critical functionality",
      "Leverage device capabilities for enhanced features",
      "Stay competitive in increasingly mobile-first markets"
    ],
    approach: "We begin with comprehensive user research and journey mapping to identify the core functionality needed in your mobile application. Our design process focuses on intuitive navigation and engagement before development begins, ensuring a user-centered app that delivers real business value.",
    processSteps: [
      {
        title: "Discovery & Planning",
        description: "Research users, define core functionality, and create a development roadmap aligned with business goals."
      },
      {
        title: "UX/UI Design",
        description: "Create wireframes and interactive prototypes focused on intuitive, engaging mobile experiences."
      },
      {
        title: "Development",
        description: "Build the application using appropriate technologies for your requirements and target platforms."
      },
      {
        title: "Testing",
        description: "Comprehensive testing across devices, operating systems, and network conditions."
      },
      {
        title: "Deployment & Marketing",
        description: "Handle app store submissions and develop launch strategies to maximize initial downloads."
      }
    ],
    whyChooseUs: [
      "Experience developing apps across diverse industries",
      "Focus on business outcomes and user engagement metrics",
      "Expertise in both native and cross-platform development",
      "Strong UI/UX design capabilities for engaging interfaces",
      "Rigorous testing process across multiple devices",
      "App store optimization and launch strategy services"
    ],
    faq: [
      {
        question: "Should we build a native app or a cross-platform solution?",
        answer: "This depends on your specific requirements, timeline, and budget. Native apps offer the best performance and access to platform-specific features, while cross-platform solutions provide faster development and easier maintenance across iOS and Android. We'll help you evaluate the tradeoffs based on your business needs."
      },
      {
        question: "How long does it take to develop a mobile app?",
        answer: "Development timelines vary based on complexity, but a typical MVP (Minimum Viable Product) app takes 3-4 months from concept to launch. More complex applications with extensive features may take 6-9 months. We often recommend a phased approach to get to market faster with core functionality."
      },
      {
        question: "How do you approach app store approval processes?",
        answer: "We design and develop with app store guidelines in mind from the beginning to minimize approval issues. Our submission process includes thorough pre-submission testing, preparing all required assets and information, and managing the submission process. We have extensive experience navigating both Apple App Store and Google Play Store requirements."
      }
    ],
    relatedCaseStudy: {
      id: "healthcare",
      title: "Healthcare Provider App for MediConnect",
      description: "We developed a HIPAA-compliant mobile application for healthcare providers that reduced missed appointments by 83% and achieved a 91% patient satisfaction rate.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  }
];
