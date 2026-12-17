import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollNavigator from "@/components/ScrollNavigator";
import { trackEvent, trackClarityEvent } from "../analytics";
import {
	CheckCircle,
	MapPin,
	Phone,
	Mail,
	Users,
	Target,
	Lightbulb,
	Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import { FadeInSection } from "@/components/FadeInSection";

const AboutUsPage = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
		document.title = "About Us - Tech Krishiv";
	}, []);

	return (
		<div className="min-h-screen flex flex-col bg-custom-dark">
			<Navbar />
			<ScrollNavigator />
			<div className="pt-24 flex-grow">
				<section className="py-16 md:py-24 pt-2 md:pt-12">
					<div className="container-custom">
						<div className="text-center max-w-2xl mx-auto mb-16">
							<div className="inline-flex items-center bg-custom-light rounded-full px-4 py-2 shadow-sm mb-4">
								<span className="inline-block w-2 h-2 rounded-full bg-custom-primary mr-2"></span>
								<span className="text-sm font-medium text-white">
									About Tech Krishiv
								</span>
							</div>
							<h1 className="text-3xl md:text-5xl font-display font-bold mb-4 text-white">
								Empowering Businesses Through{" "}
								<span className="text-gradient">Technology Solutions</span>
							</h1>
							<p className="text-white/70">
								We're more than just a tech company – we're your partners in
								growth, committed to delivering technology solutions that drive
								business success.
							</p>
						</div>

						<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
							<div className="relative rounded-2xl overflow-hidden">
								<div className="absolute inset-0 bg-gradient-to-tr from-custom-primary/30 to-transparent z-10"></div>
								<div className="relative aspect-[4/3]">
									<Image
										src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80"
										alt="Tech Krishiv team"
										fill
										className="object-cover"
									/>
								</div>
							</div>

							<div className="space-y-8">
								<h2 className="text-2xl md:text-3xl font-display font-bold text-white">
									Our Story
								</h2>

								<p className="text-white/80">
									Founded with a vision to make cutting-edge technology
									accessible to startups and small businesses, Tech Krishiv has
									evolved into a comprehensive technology partner for
									growth-oriented organizations.
								</p>

								<p className="text-white/80">
									Our journey began when our founders recognized that many small
									businesses were being priced out of quality technology
									solutions. We set out to change that by developing affordable,
									scalable, and effective tech services specifically designed
									for emerging businesses.
								</p>

								<p className="text-white/80">
									Today, we take pride in helping our clients navigate the
									complex digital landscape, providing them with the tools and
									expertise they need to thrive in an increasingly competitive
									marketplace.
								</p>
							</div>
						</div>

						<div className="mb-20">
							<div className="text-center max-w-2xl mx-auto mb-12">
								<h2 className="text-2xl md:text-3xl font-display font-bold mb-4 text-white">
									Our Core Values
								</h2>
								<p className="text-white/70">
									These principles guide everything we do and shape how we work
									with our clients.
								</p>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
								{[
									{
										icon: <Users className="w-6 h-6" />,
										title: "Client Partnership",
										description:
											"We view ourselves as an extension of your team, fully invested in your success.",
										color: "bg-blue-100 text-blue-600",
									},
									{
										icon: <Target className="w-6 h-6" />,
										title: "Results-Driven",
										description:
											"We focus on delivering measurable outcomes that drive business growth.",
										color: "bg-amber-100 text-amber-600",
									},
									{
										icon: <Lightbulb className="w-6 h-6" />,
										title: "Innovation",
										description:
											"We continuously explore new technologies to provide cutting-edge solutions.",
										color: "bg-green-100 text-green-600",
									},
									{
										icon: <Heart className="w-6 h-6" />,
										title: "Quality & Excellence",
										description:
											"We maintain the highest standards in everything we deliver.",
										color: "bg-purple-100 text-purple-600",
									},
								].map((value, index) => (
									<div
										key={index}
										className="flex flex-col items-center justify-center bg-custom-light rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 "
									>
										<div
											className={`w-12 h-12 rounded-lg ${value.color} flex items-center justify-center mb-4 mx-auto`}
										>
											{value.icon}
										</div>
										<h3 className="text-xl font-semibold font-display mb-2 text-white">
											{value.title}
										</h3>
										<p className="text-white/70 text-center">
											{value.description}
										</p>
									</div>
								))}
							</div>
						</div>

						<div className="bg-custom-light rounded-2xl p-8 md:p-12">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
								<div className="space-y-6">
									<h2 className="text-2xl md:text-3xl font-display font-bold text-white">
										Get in Touch With Our Team
									</h2>

									<p className="text-white/80">
										We'd love to hear about your business and explore how we can
										help you achieve your goals. Contact us today to schedule a
										free consultation.
									</p>

									<ul className="space-y-4">
										<li className="flex items-start">
											<MapPin className="w-5 h-5 text-custom-primary mr-2 mt-0.5 flex-shrink-0" />
											<span className="text-white/80">
												10626 City Pkwy, Surrey,
												<br /> BC V3T 0S3, Canada
											</span>
										</li>
										<li className="flex items-center">
											<Phone className="w-5 h-5 text-custom-primary mr-2 mt-0.5 flex-shrink-0 " />
											<div className="flex flex-col">
												<span className="text-white/80">+1 (236) 785-6475</span>
												<span className="text-white/80">+91 7505353897</span>
											</div>
										</li>
										<li className="flex items-start">
											<Mail className="w-5 h-5 text-custom-primary mr-2 mt-0.5 flex-shrink-0" />
											<span className="text-white/80">
												info@techkrishiv.com
											</span>
										</li>
									</ul>

									<div className="pt-4">
										<Button className="btn-primary" asChild>
											<Link
												to="/consultation"
												onClick={() => {
													trackEvent("strategy_call_click", {
														event_category: "lead",
														event_label: window.location.pathname,
													});
													trackClarityEvent("consultation_clicked");
												}}
											>
												Schedule Your Strategy Call
											</Link>
										</Button>
									</div>
								</div>

								<div className="relative">
									<iframe
										src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2607.2636852941146!2d-122.8479289!3d49.195557199999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d7bcb30a1d59%3A0x25745b977bab3b6f!2s10626%20City%20Pkwy%2C%20Surrey%2C%20BC%20V3T%200S3%2C%20Canada!5e0!3m2!1sen!2sin!4v1746342848630!5m2!1sen!2sin"
										width="100%"
										height="400"
										style={{ border: 0 }}
										allowFullScreen={true}
										loading="lazy"
										referrerPolicy="no-referrer-when-downgrade"
										title="Tech Krishiv Location"
										className="rounded-xl shadow-lg"
									></iframe>
								</div>
							</div>
						</div>
					</div>
				</section>
			</div>
			<Footer />
		</div>
	);
};

export default AboutUsPage;
