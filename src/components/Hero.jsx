import React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import { trackEvent, trackClarityEvent } from "../analytics";

const Hero = () => {
	const scrollToServices = () => {
		const servicesSection = document.getElementById("services");
		if (servicesSection) {
			servicesSection.scrollIntoView({ behavior: "smooth" });
			servicesSection.focus({ preventScroll: true });
		}
	};

	return (
		<section
			className="relative min-h-screen flex flex-col items-center bg-custom-dark overflow-hidden"
			aria-labelledby="hero-heading"
		>
			{/* Full-screen background image with overlay */}
			<div className="absolute inset-0 z-0" aria-hidden="true">
				<div className="absolute inset-0 bg-gradient-to-r from-custom-dark to-custom-dark/80 z-10"></div>
				<Image
					src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=75&w=1080"
					alt=""
					role="presentation"
					fill
					priority
					className="opacity-40"
				/>
			</div>

			{/* Content */}
			<div className="container-custom relative z-10 flex flex-col items-center justify-center flex-grow text-center">
				<h1
					id="hero-heading"
					className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 max-w-4xl"
				>
					Empowering Your Business Growth Through Technology Solutions
				</h1>

				<p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl">
					We help startups and small businesses scale efficiently with custom
					software solutions, digital marketing strategies, and technology
					consulting.
				</p>

				<div className="flex flex-col sm:flex-row gap-4 items-center">
					<Button size="lg" asChild>
						<Link
							to="/consultation"
							className="group "
							onClick={() => {
								trackEvent("consultation_click", {
									event_category: "button",
									event_label: "consultation_button",
								});
								trackClarityEvent("consultation_clicked");
							}}
						>
							Schedule a Free Consultation
							<ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
						</Link>
					</Button>

					<Button
						variant="outline"
						size="lg"
						onClick={() => {
							trackEvent("explore_our_services", {
								event_category: "button",
								event_label: "explore_services",
							});
							trackClarityEvent("explore_services");

							scrollToServices(); // existing function
						}}
					>
						Explore Our Services
					</Button>
				</div>
			</div>

			{/* Scroll indicator */}
			<div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
				<ChevronDown className="w-6 h-6 text-white/50" />
			</div>
		</section>
	);
};

export default Hero;
