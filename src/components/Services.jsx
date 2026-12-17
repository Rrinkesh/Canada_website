import React from "react";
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
	CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { trackEvent, trackClarityEvent } from "../analytics";

const ServiceCard = ({
	icon,
	title,
	description,
	features,
	className = "",
	style,
}) => {
	return (
		<div
			className={`
        relative group overflow-hidden rounded-2xl bg-custom-dark border border-custom-primary/10 p-4 sm:p-6 
        transition-all duration-300 hover:border-custom-primary/30 hover:bg-custom-light/10 
        ${className}
      `}
			style={style}
		>
			<div className="h-full flex flex-col">
				<div className="mb-4 sm:mb-6">
					<div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-custom-light/10 text-custom-primary transition-colors group-hover:bg-custom-primary/10 ">
						{icon}
					</div>
				</div>

				<h3 className="text-lg sm:text-xl font-display font-bold text-white mb-2 sm:mb-3 group-hover:text-custom-primary transition-colors">
					{title}
				</h3>

				<p className="text-white/70 mb-4 sm:mb-6 flex-grow text-sm sm:text-base">
					{description}
				</p>

				{features && features.length > 0 && (
					<ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
						{features.map((feature, index) => (
							<li key={index} className="flex items-start gap-2">
								<CheckCircle2 className="w-4 h-4 mt-1 text-custom-primary flex-shrink-0" />
								<span className="text-xs sm:text-sm text-white/70">
									{feature}
								</span>
							</li>
						))}
					</ul>
				)}

				<Link
					to={`/services/${title.toLowerCase().replace(/\s+/g, "-")}`}
					className="inline-flex items-center text-custom-primary text-xs sm:text-sm font-medium mt-2 sm:mt-4 hover:text-custom-secondary transition-colors group/link"
					onClick={() => {
						trackEvent("service_click", {
							event_category: "engagement",
							event_label: title,
						});
						trackClarityEvent("consultation_clicked");
					}}
				>
					Learn more
					<ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 transition-transform group-hover/link:translate-x-1" />
				</Link>
			</div>
		</div>
	);
};

const Services = () => {
	const services = [
		{
			icon: <Code className="w-5 h-5 sm:w-6 sm:h-6" />,
			title: "Software Development",
			description:
				"Custom software solutions designed to address your specific business challenges.",
			features: [
				"Provides fast performance and optimized code",
				"Ensures high security and data protection",
				"Focuses on user-friendly interfaces and experience",
			],
			className: "sm:col-span-2 md:col-span-2",
		},
		{
			icon: <Globe className="w-5 h-5 sm:w-6 sm:h-6" />,
			title: "Web Development",
			description:
				"Create engaging, responsive websites that convert visitors into customers.",
			className: "sm:col-span-1 md:col-span-1",
		},
		{
			icon: <Search className="w-5 h-5 sm:w-6 sm:h-6" />,
			title: "SEO & Digital Marketing",
			description:
				"Drive targeted traffic and increase your online visibility in search results.",
			className: "sm:col-span-1 md:col-span-1",
		},
		{
			icon: <Smartphone className="w-5 h-5 sm:w-6 sm:h-6" />,
			title: "Mobile Applications",
			description:
				"Expand your reach with native and cross-platform mobile applications.",
			className: "sm:col-span-1 md:col-span-1",
		},
		{
			icon: <LineChart className="w-5 h-5 sm:w-6 sm:h-6" />,
			title: "CRM Implementation",
			description:
				"Build stronger customer relationships and boost sales with tailored CRM solutions.",
			className: "sm:col-span-1 md:col-span-1",
		},
		{
			icon: <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />,
			title: "ERP Solutions",
			description:
				"Streamline your operations with integrated enterprise resource planning systems.",
			features: [
				"Centralize business processes",
				"Real-time analytics & reporting",
				"Improve operational efficiency",
			],
			className: "sm:col-span-2 md:col-span-2",
		},
	];
	// const services = [
	//   {
	//     icon: <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />,
	//     title: "ERP Solutions",
	//     description: "Streamline your operations with integrated enterprise resource planning systems.",
	//     features: [
	//       "Centralize business processes",
	//       "Real-time analytics & reporting",
	//       "Improve operational efficiency"
	//     ],
	//     className: "sm:col-span-2 md:col-span-2",
	//   },
	//   {
	//     icon: <LineChart className="w-5 h-5 sm:w-6 sm:h-6" />,
	//     title: "CRM Implementation",
	//     description: "Build stronger customer relationships and boost sales with tailored CRM solutions.",
	//     className: "sm:col-span-1 md:col-span-1",
	//   },
	//   {
	//     icon: <Globe className="w-5 h-5 sm:w-6 sm:h-6" />,
	//     title: "Web Development",
	//     description: "Create engaging, responsive websites that convert visitors into customers.",
	//     className: "sm:col-span-1 md:col-span-1",
	//   },
	//   {
	//     icon: <Smartphone className="w-5 h-5 sm:w-6 sm:h-6" />,
	//     title: "Mobile Applications",
	//     description: "Expand your reach with native and cross-platform mobile applications.",
	//     className: "sm:col-span-1 md:col-span-1",
	//   },
	//   {
	//     icon: <Code className="w-5 h-5 sm:w-6 sm:h-6" />,
	//     title: "Software Development",
	//     description: "Custom software solutions designed to address your specific business challenges.",
	//     className: "sm:col-span-1 md:col-span-1",
	//   },
	//   {
	//     icon: <Search className="w-5 h-5 sm:w-6 sm:h-6" />,
	//     title: "SEO & Digital Marketing",
	//     description: "Drive targeted traffic and increase your online visibility in search results.",
	//     features: [
	//       "Data-driven optimization",
	//       "Comprehensive keyword strategy",
	//       "Regular performance reporting"
	//     ],
	//     className: "sm:col-span-2 md:col-span-2",
	//   },
	// ];

	return (
		<section
			id="services"
			className="section-padding bg-custom-dark section-fade-in px-4 sm:px-6  "
		>
			<div className="container-custom max-w-7xl mx-auto">
				<div className="text-center max-w-xs sm:max-w-md md:max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-16">
					<h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-3 sm:mb-4  ">
						Comprehensive Tech Services for{" "}
						<span className="text-gradient">Growing Businesses</span>
					</h2>
					<p className="text-white/90 text-sm sm:text-base  ">
						From digital transformation to online visibility, we provide
						end-to-end technology solutions that help your business scale
						efficiently .
					</p>
				</div>

				<div className="grid grid-cols-1 gap-4 sm:gap-6">
					{/* First row - now fully responsive */}
					<div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6 mb-4 sm:mb-6">
						{services.slice(0, 3).map((service, index) => (
							<ServiceCard
								key={index}
								icon={service.icon}
								title={service.title}
								description={service.description}
								features={service.features}
								className={`h-full opacity-0 animate-fade-in ${service.className}`}
								style={{ animationDelay: `${index * 100}ms` }}
							/>
						))}
					</div>

					{/* Second row - now fully responsive */}
					<div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6">
						{services.slice(3).map((service, index) => (
							<ServiceCard
								key={index + 3}
								icon={service.icon}
								title={service.title}
								description={service.description}
								features={service.features}
								className={`h-full opacity-0 animate-fade-in ${service.className}`}
								style={{ animationDelay: `${(index + 3) * 100}ms` }}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Services;
