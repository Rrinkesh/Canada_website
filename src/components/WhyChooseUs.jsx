import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { trackEvent, trackClarityEvent } from "../analytics";
import {
	CheckCircle,
	Code2,
	Gauge,
	HeartHandshake,
	Shield,
} from "lucide-react";
import "../../src/style/components/why-choose-us.css";

const reasons = [
	{
		icon: <Code2 className="reason-card-icon" />,
		title: "Technical Excellence",
		description:
			"Our team of expert developers and engineers brings years of experience in delivering high-quality technical solutions.",
		color: "bg-gradient-to-br from-blue-500/10 to-blue-600/10",
	},
	{
		icon: <Gauge className="reason-card-icon" />,
		title: "Fast Delivery",
		description:
			"We understand time is crucial for your business. Our agile approach ensures quick deployment without compromising quality.",
		color: "bg-gradient-to-br from-green-500/10 to-green-600/10",
	},
	{
		icon: <HeartHandshake className="reason-card-icon" />,
		title: "Client-First Approach",
		description:
			"Your success is our priority. We work closely with you to understand your needs and deliver solutions that exceed expectations.",
		color: "bg-gradient-to-br from-purple-500/10 to-purple-600/10",
	},
	{
		icon: <Shield className="reason-card-icon" />,
		title: "Reliable Support",
		description:
			"Our commitment doesn't end at deployment. We provide ongoing support to ensure your solutions continue to perform optimally.",
		color: "bg-gradient-to-br from-red-500/10 to-red-600/10",
	},
];

const WhyChooseUs = () => {
	return (
		<section
			id="why-us"
			className="why-choose-section"
			aria-labelledby="why-choose-us-heading"
		>
			<div className="why-choose-background"></div>

			<div className="container-custom">
				<div className="content-grid">
					<div className="space-y-8">
						<div>
							<h2 id="why-choose-us-heading" className="why-choose-heading">
								Our Commitment to Your Business Success
							</h2>

							<p className="why-choose-description">
								We believe in building long-term partnerships with our clients.
								Our success is measured by your growth and achievement of
								business goals.
							</p>
						</div>

						<ul className="benefit-list" role="list">
							{[
								"No long-term contracts required – we earn your business every day",
								"Dedicated account manager for each client relationship",
								"Regular progress updates and transparent communication",
								"Post-project support and maintenance options",
								"Continuous improvement and optimization recommendations",
								"Technology partnership that grows with your business",
							].map((point, index) => (
								<li key={index} className="benefit-list-item" role="listitem">
									<CheckCircle className="benefit-list-icon" />
									<span className="why-choose-list-item">{point}</span>
								</li>
							))}
						</ul>

						<div className="pt-4">
							<Button className="strategy-call-button" asChild>
								<Link
									to="/consultation"
									onClick={() => {
										trackEvent("strategy_call_click", {
											event_category: "lead",
											event_label: "strategy_call_button",
										});
										trackClarityEvent("strategy_call_button");
									}}
								>
									Schedule Your Strategy Call
								</Link>
							</Button>
						</div>
					</div>

					<div className="reasons-grid">
						{reasons.map((reason, index) => (
							<div
								key={index}
								className="reason-card"
								style={{ animationDelay: `${index * 150}ms` }}
							>
								<div className={`reason-card-icon-container ${reason.color}`}>
									{reason.icon}
								</div>
								<h3 className="reason-card-title">{reason.title}</h3>
								<p className="reason-card-description">{reason.description}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default WhyChooseUs;
