"use client";

import { useState, useEffect } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../components/firebase";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollNavigator from "@/components/ScrollNavigator";
import { ArrowRight, BarChart, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { trackEvent, trackClarityEvent } from "../analytics";

// Existing hardcoded case studies data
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
			{
				icon: <TrendingUp />,
				stat: "153%",
				text: "increase in conversion rate",
			},
			{
				icon: <Users />,
				stat: "10,000+",
				text: "new customers within 3 months",
			},
			{
				icon: <BarChart />,
				stat: "68%",
				text: "reduction in cart abandonment",
			},
		],
		challenge:
			"The client was struggling with an outdated e-commerce platform that had poor mobile responsiveness, slow loading times, and a complex checkout process leading to high cart abandonment rates.",
		solution:
			"We implemented a complete redesign with a mobile-first approach, optimized site performance, simplified the checkout process, and integrated their inventory management system with the online store.",
		fullContent:
			"Our team of UX researchers first conducted a comprehensive analysis of the user journey, identifying key friction points in the checkout process. We then redesigned the entire user experience with a focus on mobile devices, which accounted for 70% of their traffic. The new design featured a streamlined product discovery flow, prominently displayed product reviews, and a one-page checkout process. We also implemented advanced analytics tracking to provide ongoing optimization opportunities.",
		createdAt: new Date("2023-01-01"), // Add creation date for sorting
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
		createdAt: new Date("2023-02-01"), // Add creation date for sorting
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
			{
				icon: <TrendingUp />,
				stat: "325%",
				text: "increase in organic traffic",
			},
			{ icon: <Users />, stat: "200+", text: "new monthly appointments" },
			{
				icon: <BarChart />,
				stat: "Top 3",
				text: "Google ranking for key services",
			},
		],
		challenge:
			"This established local business was losing market share to new competitors with stronger online presence, despite having superior services and experienced staff.",
		solution:
			"We implemented a comprehensive digital strategy including a new mobile-responsive website, Google My Business optimization, local SEO, and a review management system to highlight their excellent customer service.",
		fullContent:
			"Our local SEO strategy began with thorough keyword research focused specifically on the geographic area and pet care services. We developed a content strategy that highlighted the business's unique selling points and longstanding community presence. The Google My Business profile was fully optimized with regular posts, accurate business information, and a photo strategy. We also implemented a review solicitation system that encouraged satisfied customers to share their experiences online, quickly building social proof that boosted visibility in local search results.",
		createdAt: new Date("2023-03-01"), // Add creation date for sorting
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
			{
				icon: <TrendingUp />,
				stat: "83%",
				text: "reduction in missed appointments",
			},
			{ icon: <Users />, stat: "4,300+", text: "monthly active users" },
			{ icon: <BarChart />, stat: "91%", text: "patient satisfaction rate" },
		],
		challenge:
			"The healthcare provider needed a secure, compliant solution that would allow patients to book appointments, conduct virtual consultations, and access their medical records from their mobile devices.",
		solution:
			"We developed a custom mobile application with end-to-end encryption, secure authentication, and seamless integration with their existing electronic health record (EHR) system.",
		fullContent:
			"Security and compliance were the primary considerations throughout the development process. We implemented multi-factor authentication, end-to-end encryption for all patient communications, and detailed audit logging to ensure HIPAA compliance. The application was built with React Native to ensure consistent experience across iOS and Android platforms while allowing for rapid development cycles. The virtual consultation feature included high-quality video streaming with fallback options for users with limited bandwidth.",
		createdAt: new Date("2023-04-01"), // Add creation date for sorting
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
			{
				icon: <TrendingUp />,
				stat: "42%",
				text: "reduction in operational costs",
			},
			{ icon: <Users />, stat: "28%", text: "increase in production capacity" },
			{
				icon: <BarChart />,
				stat: "99.7%",
				text: "inventory accuracy achieved",
			},
		],
		challenge:
			"The manufacturing company was struggling with inefficient workflows due to disconnected legacy systems for inventory management, production planning, and order processing.",
		solution:
			"We implemented a customized ERP solution that integrated all business processes, automated repetitive tasks, and provided real-time analytics for decision-making.",
		fullContent:
			"After a thorough audit of existing systems and workflows, we selected an ERP platform that could be customized to the company's specific manufacturing processes. We developed custom modules for their specialized production tracking needs and created data migration strategies to ensure a smooth transition from legacy systems. The implementation included a phased rollout approach to minimize disruption to ongoing operations, with comprehensive training for staff at each phase.",
		createdAt: new Date("2023-05-01"), // Add creation date for sorting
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
			{
				icon: <TrendingUp />,
				stat: "87%",
				text: "student engagement increase",
			},
			{ icon: <Users />, stat: "12,000+", text: "active student users" },
			{ icon: <BarChart />, stat: "22%", text: "improvement in test scores" },
		],
		challenge:
			"The education company needed a scalable platform that could deliver personalized learning experiences to students while providing teachers with actionable insights about student progress.",
		solution:
			"We created a comprehensive learning platform with adaptive content delivery, interactive exercises, real-time progress tracking, and detailed analytics for educators.",
		fullContent:
			"The platform's architecture was designed around a sophisticated learning algorithm that adapted content difficulty based on individual student performance. We incorporated gamification elements to boost engagement and built robust analytics dashboards for teachers to identify struggling students. The solution included an offline mode for students with limited internet access and integration capabilities with popular learning management systems already in use at schools.",
		createdAt: new Date("2023-06-01"), // Add creation date for sorting
	},
];

const CaseStudiesPage = () => {
	const [caseStudiesData, setCaseStudiesData] = useState([]);
	const [loading, setLoading] = useState(true);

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
		};

		return (
			fallbackImages[category] ||
			"https://images.unsplash.com/photo-1518709268805-4e9042af2176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
		);
	};

	// Function to transform database post to case study format
	const transformPostToCaseStudy = (post) => {
		// Create results array with proper icon components and structure
		const results = [];

		// Add result 1 if data exists
		if (post.result1_stat && post.result1_text) {
			results.push({
				icon: <TrendingUp className="w-4 h-4" />,
				stat: post.result1_stat,
				text: post.result1_text,
			});
		}

		// Add result 2 if data exists
		if (post.result2_stat && post.result2_text) {
			results.push({
				icon: <Users className="w-4 h-4" />,
				stat: post.result2_stat,
				text: post.result2_text,
			});
		}

		// Add result 3 if data exists
		if (post.result3_stat && post.result3_text) {
			results.push({
				icon: <BarChart className="w-4 h-4" />,
				stat: post.result3_stat,
				text: post.result3_text,
			});
		}

		// If no results exist, provide default ones
		if (results.length === 0) {
			results.push({
				icon: <TrendingUp className="w-4 h-4" />,
				stat: "100%",
				text: "project success",
			});
		}

		// Handle createdAt properly
		let createdAt = new Date();
		if (post.createdAt) {
			if (post.createdAt.toDate) {
				// Firestore timestamp
				createdAt = post.createdAt.toDate();
			} else if (post.createdAt instanceof Date) {
				// Already a Date object
				createdAt = post.createdAt;
			} else {
				// String or other format
				createdAt = new Date(post.createdAt);
			}
		}

		return {
			id: post.id, // Use Firestore document ID for routing
			title: post.title || "Untitled Case Study",
			company: post.company || "Client",
			category: post.category || "Technology",
			image:
				post.image || getCategoryFallbackImage(post.category || "Technology"),
			description: post.description || "No description available",
			results: results,
			challenge: post.challenge || "Challenge details not available",
			solution: post.solution || "Solution details not available",
			fullContent: post.fullContent || "Full content not available",
			createdAt: createdAt, // Properly formatted date
			isFromDatabase: true, // Flag to identify database posts
		};
	};

	// Fetch case studies from database
	const fetchCaseStudies = async () => {
		try {
			// First, try to get posts ordered by creation date (newest first)
			let dbPosts = [];
			try {
				const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
				const querySnapshot = await getDocs(q);
				dbPosts = querySnapshot.docs.map((doc) => ({
					id: doc.id,
					...doc.data(),
				}));
			} catch (orderError) {
				// If ordering fails (maybe createdAt field doesn't exist on some docs), get all posts
				console.log("Ordering failed, fetching all posts:", orderError);
				const querySnapshot = await getDocs(collection(db, "posts"));
				dbPosts = querySnapshot.docs.map((doc) => ({
					id: doc.id,
					...doc.data(),
				}));

				// Sort manually by createdAt if it exists, newest first
				dbPosts.sort((a, b) => {
					const dateA = a.createdAt
						? new Date(a.createdAt.toDate())
						: new Date(0);
					const dateB = b.createdAt
						? new Date(b.createdAt.toDate())
						: new Date(0);
					return dateB - dateA; // Newest first
				});
			}

			console.log("Fetched database posts:", dbPosts.length);

			// Transform database posts to case study format
			const transformedPosts = dbPosts.map(transformPostToCaseStudy);

			// Put database posts FIRST, then existing case studies
			const combinedCaseStudies = [
				...transformedPosts,
				...existingCaseStudiesData,
			];

			console.log("Total case studies:", combinedCaseStudies.length);
			console.log(
				"First 3 case studies:",
				combinedCaseStudies
					.slice(0, 3)
					.map((s) => ({ id: s.id, title: s.title })),
			);

			setCaseStudiesData(combinedCaseStudies);
		} catch (error) {
			console.error("Error fetching case studies:", error);
			// If there's an error, keep the existing case studies
			setCaseStudiesData(existingCaseStudiesData);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		window.scrollTo(0, 0);
		document.title = "Case Studies - Tech Krishiv";
		fetchCaseStudies();
	}, []);

	if (loading) {
		return (
			<div className="min-h-screen bg-custom-dark flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-custom-primary mx-auto mb-4"></div>
					<p className="text-white">Loading case studies...</p>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-custom-dark ">
			<Navbar />
			<ScrollNavigator />

			<main className="pt-2 md:pt-20">
				<section className="section-padding">
					<div className="container-custom">
						<div className="text-center max-w-3xl mx-auto mb-16">
							<h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
								Our Success <span className="text-gradient">Stories</span>
							</h1>
							<p className="text-white/80 text-lg">
								Explore how we've helped businesses across industries leverage
								technology to overcome challenges and achieve remarkable growth.
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
							{caseStudiesData.map((study, index) => (
								<div
									key={study.id}
									className="bg-custom-light rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
								>
									{/* New Badge for database posts */}
									{study.isFromDatabase && index < 5 && (
										<div className="absolute top-4 right-4 z-10">
											<span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
												NEW
											</span>
										</div>
									)}

									<div className="relative h-60">
										<img
											src={study.image || "/placeholder.svg"}
											alt={study.title}
											className="w-full h-full object-cover"
											onError={(e) => {
												// Use category-specific fallback if the original image fails
												e.target.src = getCategoryFallbackImage(study.category);
											}}
										/>
										<div className="absolute top-4 left-4">
											<span className="text-sm font-medium text-white px-3 py-1 bg-custom-primary rounded-full">
												{study.category}
											</span>
										</div>
									</div>

									<div className="p-6">
										<h3 className="text-xl font-display font-bold mb-3 text-white">
											{study.title}
										</h3>
										<p className="text-white/70 mb-4 line-clamp-3">
											{study.description}
										</p>

										<div className="flex justify-between items-center mb-4">
											<div className="text-sm text-custom-primary font-medium">
												Client: {study.company}
											</div>
											{study.results && study.results.length > 0 && (
												<div className="flex items-center">
													<span className="text-custom-primary mr-1">
														{study.results[0].icon}
													</span>
													<span className="text-sm font-bold text-white">
														{study.results[0].stat}
													</span>
												</div>
											)}
										</div>

										<Button className="w-full btn-primary group" asChild>
											<Link to={`/case-studies/${study.id}`}>
												View Case Study
												<ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
											</Link>
										</Button>
									</div>
								</div>
							))}
						</div>

						<div className="mt-16 text-center">
							<h3 className="text-2xl font-display font-bold mb-4 text-white">
								Ready to Write Your Success Story?
							</h3>
							<p className="text-white/70 max-w-2xl mx-auto mb-8">
								Let's discuss how our technology solutions can help your
								business achieve similar results.
							</p>
							<Button className="btn-primary" asChild>
								<Link
									to="/consultation"
									onClick={() => {
										trackEvent("consultation_click", {
											event_category: "lead",
											event_label: window.location.pathname,
										});
										trackClarityEvent("consultation_clicked");
									}}
								>
									Book Your Free Consultation
								</Link>
							</Button>
						</div>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
};

export default CaseStudiesPage;
