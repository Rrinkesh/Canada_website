import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollNavigator from "@/components/ScrollNavigator";
import { trackEvent, trackClarityEvent } from "../analytics";
import {
	BarChart3,
	Globe,
	Code,
	LineChart,
	Search,
	PenTool,
	MapPin,
	Smartphone,
	ArrowRight,
} from "lucide-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";

const ServiceCard = ({ icon, title, description, benefits, slug }) => {
	return (
		<Card className="card-hover overflow-hidden bg-custom-light border border-custom-primary/10  ">
			<CardHeader className="pb-4">
				<div className="w-12 h-12 flex items-center justify-center rounded-lg bg-custom-primary/10 text-custom-primary mb-4">
					{icon}
				</div>
				<CardTitle className="text-xl font-display text-custom-primary">
					{title}
				</CardTitle>
			</CardHeader>
			<CardContent className="pb-2">
				<CardDescription className="text-white/70 mb-4">
					{description}
				</CardDescription>
				<ul className="space-y-2">
					{benefits.map((benefit, index) => (
						<li key={index} className="flex items-start">
							<span className="w-1.5 h-1.5 rounded-full bg-custom-accent mt-2 mr-2"></span>
							<span className="text-sm text-white/80">{benefit}</span>
						</li>
					))}
				</ul>
			</CardContent>
			<CardFooter>
				<Link
					to={`/services/${slug}`}
					className=" font-medium text-sm flex items-center hover:underline group"
					onClick={() => {
						trackEvent("service_click", {
							event_category: "engagement",
							event_label: slug,
						});
						trackClarityEvent(slug);
					}}
				>
					Learn more
					<ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
				</Link>
			</CardFooter>
		</Card>
	);
};

const ServicesPage = () => {
	const services = [
		{
			icon: <BarChart3 className="w-6 h-6" />,
			title: "ERP Solutions",
			description:
				"Streamline your operations with integrated enterprise resource planning systems.",
			benefits: [
				"Centralize business processes",
				"Real-time analytics & reporting",
				"Improve operational efficiency",
			],
			delay: 100,
			slug: "erp-solutions",
		},
		{
			icon: <LineChart className="w-6 h-6" />,
			title: "CRM Implementation",
			description:
				"Build stronger customer relationships and boost sales with tailored CRM solutions.",
			benefits: [
				"360° view of customer interactions",
				"Automate sales processes",
				"Increase customer retention",
			],
			delay: 200,
			slug: "crm-implementation",
		},
		{
			icon: <Globe className="w-6 h-6" />,
			title: "Web Development",
			description:
				"Create engaging, responsive websites that convert visitors into customers.",
			benefits: [
				"Mobile-optimized experiences",
				"SEO-friendly architecture",
				"Scalable web applications",
			],
			delay: 300,
			slug: "web-development",
		},
		{
			icon: <Search className="w-6 h-6" />,
			title: "SEO & Digital Marketing",
			description:
				"Drive targeted traffic and increase your online visibility in search results.",
			benefits: [
				"Data-driven optimization",
				"Comprehensive keyword strategy",
				"Regular performance reporting",
			],
			delay: 400,
			slug: "seo-digital-marketing",
		},
		{
			icon: <PenTool className="w-6 h-6" />,
			title: "Graphic Design",
			description:
				"Create a memorable brand identity with professional visual design services.",
			benefits: [
				"Brand identity development",
				"Marketing material design",
				"UI/UX design for digital products",
			],
			delay: 500,
			slug: "graphic-design",
		},
		{
			icon: <MapPin className="w-6 h-6" />,
			title: "Google My Business",
			description: "Optimize your local presence and attract nearby customers.",
			benefits: [
				"Local SEO implementation",
				"Review management strategy",
				"Google Maps optimization",
			],
			delay: 600,
			slug: "google-my-business",
		},
		{
			icon: <Code className="w-6 h-6" />,
			title: "Software Development",
			description:
				"Custom software solutions designed to address your specific business challenges.",
			benefits: [
				"Tailored to your requirements",
				"Secure & scalable architecture",
				"Ongoing technical support",
			],
			delay: 700,
			slug: "software-development",
		},
		{
			icon: <Smartphone className="w-6 h-6" />,
			title: "Mobile Applications",
			description:
				"Expand your reach with native and cross-platform mobile applications.",
			benefits: [
				"iOS & Android development",
				"Intuitive user experience",
				"Offline functionality",
			],
			delay: 800,
			slug: "mobile-applications",
		},
	];

	useEffect(() => {
		window.scrollTo(0, 0);
		document.title = "Our Services - Tech Krishiv";
	}, []);

	return (
		<div className="min-h-screen  flex flex-col bg-custom-dark ">
			<Navbar />
			<ScrollNavigator />
			<div className="pt-20  flex-grow ">
				<section className="py-16 md:py-28 pt-2 md:pt-12  ">
					<div className="container-custom">
						<div className="text-center max-w-2xl mx-auto mb-16">
							<div className="inline-flex items-center bg-custom-light/30 rounded-full px-4 py-2 shadow-sm mb-4 border border-custom-primary/20">
								<span className="inline-block w-2 h-2 rounded-full bg-custom-primary mr-2"></span>
								<span className="text-sm font-medium text-white">
									Our Services
								</span>
							</div>
							<h1 className="text-3xl md:text-5xl font-display font-bold mb-4 text-white">
								Comprehensive Tech Services for{" "}
								<span className="text-gradient">Growing Businesses</span>
							</h1>
							<p className="text-white/70">
								From digital transformation to online visibility, we provide
								end-to-end technology solutions that help your business scale
								efficiently.
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
							{services.map((service, index) => (
								<ServiceCard
									key={index}
									icon={service.icon}
									title={service.title}
									description={service.description}
									benefits={service.benefits}
									delay={service.delay}
									slug={service.slug}
								/>
							))}
						</div>
					</div>
				</section>
			</div>
			<Footer />
		</div>
	);
};

export default ServicesPage;
