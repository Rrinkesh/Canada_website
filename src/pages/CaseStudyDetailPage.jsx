"use client"

import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../components/firebase"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollNavigator from "@/components/ScrollNavigator"
import { ArrowLeft, BarChart, TrendingUp, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

// Same hardcoded data as in the main case studies page
const existingCaseStudiesData = [
  {
    id: "ecommerce",
    title: "E-commerce Growth",
    company: "RetailBoost",
    category: "E-commerce",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description:
      "Transformed an underperforming online store into a high-converting e-commerce platform with integrated inventory management.",
    results: [
      { icon: <TrendingUp />, stat: "153%", text: "increase in conversion rate" },
      { icon: <Users />, stat: "10,000+", text: "new customers within 3 months" },
      { icon: <BarChart />, stat: "68%", text: "reduction in cart abandonment" },
    ],
    challenge:
      "The client was struggling with an outdated e-commerce platform that had poor mobile responsiveness, slow loading times, and a complex checkout process leading to high cart abandonment rates.",
    solution:
      "We implemented a complete redesign with a mobile-first approach, optimized site performance, simplified the checkout process, and integrated their inventory management system with the online store.",
    fullContent:
      "Our team of UX researchers first conducted a comprehensive analysis of the user journey, identifying key friction points in the checkout process. We then redesigned the entire user experience with a focus on mobile devices, which accounted for 70% of their traffic. The new design featured a streamlined product discovery flow, prominently displayed product reviews, and a one-page checkout process. We also implemented advanced analytics tracking to provide ongoing optimization opportunities.",
  },
  {
    id: "saas",
    title: "SaaS Platform Launch",
    company: "TaskFlow",
    category: "SaaS",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description:
      "Developed and launched a project management SaaS application with custom features and a scalable architecture.",
    results: [
      { icon: <TrendingUp />, stat: "2,500+", text: "users in first month" },
      { icon: <Users />, stat: "92%", text: "user satisfaction rating" },
      { icon: <BarChart />, stat: "46%", text: "faster project completion" },
    ],
    challenge:
      "The startup needed to bring their innovative project management concept to market quickly while ensuring the platform could scale with rapid user growth and handle complex workflows.",
    solution:
      "We built a custom SaaS platform with React and Node.js, implemented real-time collaboration features, and created a flexible architecture that could easily scale with increasing users and data.",
    fullContent:
      "Starting with an in-depth workshop to understand the core value proposition, we designed a user-centric interface that balanced powerful features with ease of use. The application was built using a microservices architecture to ensure individual components could scale independently based on demand. We implemented WebSocket technology for real-time updates across user dashboards and incorporated comprehensive analytics to help the client understand user behavior patterns.",
  },
  {
    id: "local",
    title: "Local Business Visibility",
    company: "PetCare Plus",
    category: "Local Business",
    image:
      "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description:
      "Revitalized a local pet care business with a complete digital presence overhaul and local SEO campaign.",
    results: [
      { icon: <TrendingUp />, stat: "325%", text: "increase in organic traffic" },
      { icon: <Users />, stat: "200+", text: "new monthly appointments" },
      { icon: <BarChart />, stat: "Top 3", text: "Google ranking for key services" },
    ],
    challenge:
      "This established local business was losing market share to new competitors with stronger online presence, despite having superior services and experienced staff.",
    solution:
      "We implemented a comprehensive digital strategy including a new mobile-responsive website, Google My Business optimization, local SEO, and a review management system to highlight their excellent customer service.",
    fullContent:
      "Our local SEO strategy began with thorough keyword research focused specifically on the geographic area and pet care services. We developed a content strategy that highlighted the business's unique selling points and longstanding community presence. The Google My Business profile was fully optimized with regular posts, accurate business information, and a photo strategy. We also implemented a review solicitation system that encouraged satisfied customers to share their experiences online, quickly building social proof that boosted visibility in local search results.",
  },
  {
    id: "healthcare",
    title: "Healthcare Provider App",
    company: "MediConnect",
    category: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description:
      "Created a secure, HIPAA-compliant mobile application connecting patients with healthcare providers for virtual consultations.",
    results: [
      { icon: <TrendingUp />, stat: "83%", text: "reduction in missed appointments" },
      { icon: <Users />, stat: "4,300+", text: "monthly active users" },
      { icon: <BarChart />, stat: "91%", text: "patient satisfaction rate" },
    ],
    challenge:
      "The healthcare provider needed a secure, compliant solution that would allow patients to book appointments, conduct virtual consultations, and access their medical records from their mobile devices.",
    solution:
      "We developed a custom mobile application with end-to-end encryption, secure authentication, and seamless integration with their existing electronic health record (EHR) system.",
    fullContent:
      "Security and compliance were the primary considerations throughout the development process. We implemented multi-factor authentication, end-to-end encryption for all patient communications, and detailed audit logging to ensure HIPAA compliance. The application was built with React Native to ensure consistent experience across iOS and Android platforms while allowing for rapid development cycles. The virtual consultation feature included high-quality video streaming with fallback options for users with limited bandwidth.",
  },
  {
    id: "manufacturing",
    title: "Manufacturing ERP Integration",
    company: "PrecisionCraft",
    category: "Manufacturing",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description:
      "Streamlined operations for a mid-sized manufacturer by integrating disparate systems into a unified ERP solution.",
    results: [
      { icon: <TrendingUp />, stat: "42%", text: "reduction in operational costs" },
      { icon: <Users />, stat: "28%", text: "increase in production capacity" },
      { icon: <BarChart />, stat: "99.7%", text: "inventory accuracy achieved" },
    ],
    challenge:
      "The manufacturing company was struggling with inefficient workflows due to disconnected legacy systems for inventory management, production planning, and order processing.",
    solution:
      "We implemented a customized ERP solution that integrated all business processes, automated repetitive tasks, and provided real-time analytics for decision-making.",
    fullContent:
      "After a thorough audit of existing systems and workflows, we selected an ERP platform that could be customized to the company's specific manufacturing processes. We developed custom modules for their specialized production tracking needs and created data migration strategies to ensure a smooth transition from legacy systems. The implementation included a phased rollout approach to minimize disruption to ongoing operations, with comprehensive training for staff at each phase.",
  },
  {
    id: "education",
    title: "EdTech Learning Platform",
    company: "EduVision",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description:
      "Developed an interactive learning platform for K-12 students with personalized learning paths and progress tracking.",
    results: [
      { icon: <TrendingUp />, stat: "87%", text: "student engagement increase" },
      { icon: <Users />, stat: "12,000+", text: "active student users" },
      { icon: <BarChart />, stat: "22%", text: "improvement in test scores" },
    ],
    challenge:
      "The education company needed a scalable platform that could deliver personalized learning experiences to students while providing teachers with actionable insights about student progress.",
    solution:
      "We created a comprehensive learning platform with adaptive content delivery, interactive exercises, real-time progress tracking, and detailed analytics for educators.",
    fullContent:
      "The platform's architecture was designed around a sophisticated learning algorithm that adapted content difficulty based on individual student performance. We incorporated gamification elements to boost engagement and built robust analytics dashboards for teachers to identify struggling students. The solution included an offline mode for students with limited internet access and integration capabilities with popular learning management systems already in use at schools.",
  },
]

const CaseStudyDetailPage = () => {
  const { id } = useParams()
  const [caseStudy, setCaseStudy] = useState(null)
  const [loading, setLoading] = useState(true)
  const [allCaseStudies, setAllCaseStudies] = useState([])

  // Function to get category-specific fallback image
  const getCategoryFallbackImage = (category) => {
    const fallbackImages = {
      Technology:
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      Business:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      Marketing:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      Design:
        "https://images.unsplash.com/photo-1558655146-d09347e92766?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      Development:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "Case Study":
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      Tutorial:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      News: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      Healthcare:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      Education:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "E-commerce":
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      SaaS: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      Manufacturing:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    }

    return (
      fallbackImages[category] ||
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    )
  }

  // Function to transform database post to case study format (same as main page)
  const transformPostToCaseStudy = (post) => {
    const results = []

    if (post.result1_stat && post.result1_text) {
      results.push({
        icon: <TrendingUp className="w-6 h-6" />,
        stat: post.result1_stat,
        text: post.result1_text,
      })
    }

    if (post.result2_stat && post.result2_text) {
      results.push({
        icon: <Users className="w-6 h-6" />,
        stat: post.result2_stat,
        text: post.result2_text,
      })
    }

    if (post.result3_stat && post.result3_text) {
      results.push({
        icon: <BarChart className="w-6 h-6" />,
        stat: post.result3_stat,
        text: post.result3_text,
      })
    }

    if (results.length === 0) {
      results.push({
        icon: <TrendingUp className="w-6 h-6" />,
        stat: "100%",
        text: "project success",
      })
    }

    return {
      id: post.id,
      title: post.title || "Untitled Case Study",
      company: post.company || "Client",
      category: post.category || "Technology",
      image: post.image || getCategoryFallbackImage(post.category || "Technology"), // Use database image or category-specific fallback
      description: post.description || "No description available",
      results: results,
      challenge: post.challenge || "Challenge details not available",
      solution: post.solution || "Solution details not available",
      fullContent: post.fullContent || "Full content not available",
    }
  }

  // Fetch all case studies (hardcoded + database)
  const fetchAllCaseStudies = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "posts"))
      const dbPosts = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))

      const transformedPosts = dbPosts.map(transformPostToCaseStudy)
      const combinedCaseStudies = [...existingCaseStudiesData, ...transformedPosts]

      setAllCaseStudies(combinedCaseStudies)

      // Find the specific case study by ID
      const study = combinedCaseStudies.find((study) => study.id === id)
      if (study) {
        setCaseStudy(study)
        document.title = `${study.title} Case Study - Tech Krishiv`
      }
    } catch (error) {
      console.error("Error fetching case studies:", error)
      // Fallback to hardcoded data only
      setAllCaseStudies(existingCaseStudiesData)
      const study = existingCaseStudiesData.find((study) => study.id === id)
      if (study) {
        setCaseStudy(study)
        document.title = `${study.title} Case Study - Tech Krishiv`
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    fetchAllCaseStudies()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-custom-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-custom-primary mx-auto mb-4"></div>
          <p className="text-white">Loading case study...</p>
        </div>
      </div>
    )
  }

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-custom-dark ">
        <Navbar />
        <main className="pt-28 md:pt-32">
          <div className="container-custom">
            <div className="text-center">
              <h1 className="text-3xl font-display font-bold text-white mb-4">Case Study Not Found</h1>
              <Link to="/case-studies" className="text-custom-primary hover:underline">
                Back to All Case Studies
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-custom-dark  ">
      <Navbar />
      <ScrollNavigator />

      <main className="pt-28 md:pt-32">
        <div className="container-custom">
          <Link
            to="/case-studies"
            className="inline-flex items-center text-custom-primary hover:text-custom-primary/80 hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Case Studies
          </Link>

          <div className="bg-custom-light rounded-2xl overflow-hidden">
            <div className="relative h-96">
              <img
                src={caseStudy.image || "/placeholder.svg"}
                alt={caseStudy.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Use category-specific fallback if the original image fails
                  e.target.src = getCategoryFallbackImage(caseStudy.category)
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="inline-block bg-custom-primary text-white px-4 py-1 rounded-full text-sm font-medium mb-4">
                  {caseStudy.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{caseStudy.title}</h1>
                <p className="text-white/90 text-xl">Client: {caseStudy.company}</p>
              </div>
            </div>

            <div className="p-8 md:p-12">
              {caseStudy.results && caseStudy.results.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                  {caseStudy.results.map((result, index) => (
                    <div key={index} className="bg-black/20 p-6 rounded-xl border border-custom-primary/10">
                      <div className="text-custom-primary mb-3">{result.icon}</div>
                      <div className="text-3xl font-bold text-white mb-2">{result.stat}</div>
                      <div className="text-white/70">{result.text}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-display font-bold text-white mb-4">The Challenge</h2>
                  <p className="text-white/70 leading-relaxed">{caseStudy.challenge}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-bold text-white mb-4">Our Solution</h2>
                  <p className="text-white/70 leading-relaxed">{caseStudy.solution}</p>
                </div>

                {caseStudy.fullContent && (
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white mb-4">Implementation Details</h2>
                    <div className="text-white/70 leading-relaxed whitespace-pre-line">{caseStudy.fullContent}</div>
                  </div>
                )}
              </div>

              {/* Call to Action */}
              <div className="mt-12 pt-8 border-t border-custom-primary/10">
                <div className="text-center">
                  <h3 className="text-2xl font-display font-bold text-white mb-4">
                    Ready to Start Your Success Story?
                  </h3>
                  <p className="text-white/70 mb-6 max-w-2xl mx-auto">
                    Let's discuss how we can help your business achieve similar results with our technology solutions.
                  </p>
                  <Button className="btn-primary" asChild>
                    <Link to="/consultation">Get Your Free Consultation</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default CaseStudyDetailPage
