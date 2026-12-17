import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { trackEvent, trackClarityEvent } from "../analytics";

const CTA = () => {
	const form = useRef();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitStatus, setSubmitStatus] = useState(null);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		company: "",
		service: "",
		message: "",
	});

	const handleChange = (e) => {
		const { id, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[id]: value,
		}));
	};

	const sendEmail = (e) => {
		e.preventDefault();
		setIsSubmitting(true);

		const serviceId = "service_uz9t6ui";
		const templateId = "template_5k14hbg";
		const publicKey = "ne5hQ4lOZZqs-puBb";

		emailjs
			.sendForm(serviceId, templateId, form.current, publicKey)
			.then((result) => {
				console.log("Email sent successfully:", result.text);
				setSubmitStatus("success");
				// Reset form
				form.current.reset();
				setFormData({
					name: "",
					email: "",
					company: "",
					service: "",
					message: "",
				});
			})
			.catch((error) => {
				console.error("Email sending failed:", error.text);
				setSubmitStatus("error");
			})
			.finally(() => {
				setIsSubmitting(false);
				// Reset status after 5 seconds
				setTimeout(() => {
					setSubmitStatus(null);
				}, 5000);
			});
	};

	return (
		<section className="section-padding bg-gradient-to-br from-custom-primary to-custom-secondary text-white ">
			<div className="container-custom">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					<div className="space-y-6">
						<h2 className="text-3xl md:text-4xl font-display font-bold">
							Ready to Scale Your Business with Technology?
						</h2>
						<p className="text-white/80 text-lg">
							Book your free consultation today and discover how our tailored
							tech solutions can help your business grow faster and operate more
							efficiently.
						</p>

						<ul className="space-y-3">
							{[
								"No obligation - just expert advice",
								"Get a customized growth roadmap",
								"Learn about potential quick wins",
								"30-minute strategy session",
							].map((point, index) => (
								<li key={index} className="flex items-center">
									<CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
									<span>{point}</span>
								</li>
							))}
						</ul>

						<Button
							className="bg-white text-custom-primary hover:bg-white/90 hover:text-custom-secondary font-semibold py-6 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
							asChild
						>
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
								<ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
							</Link>
						</Button>
					</div>

					<div className="bg-white rounded-xl shadow-xl p-8">
						<h3 className="text-2xl font-display font-bold text-custom-dark mb-6">
							Let's Connect
						</h3>

						{submitStatus === "success" && (
							<div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg flex items-center">
								<CheckCircle className="w-5 h-5 mr-2" />
								<p className="text-green-700">
									Thank you! Your message has been sent successfully.
								</p>
							</div>
						)}

						{submitStatus === "error" && (
							<div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
								<p>Something went wrong. Please try again later.</p>
							</div>
						)}

						<form ref={form} onSubmit={sendEmail} className="space-y-5">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
								<div>
									<label
										htmlFor="name"
										className="block text-sm font-medium text-custom-dark mb-1"
									>
										Your Name
									</label>
									<input
										type="text"
										id="name"
										name="name"
										value={formData.name}
										onChange={handleChange}
										className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-custom-primary/50 text-custom-dark"
										placeholder="John Smith"
										required
									/>
								</div>
								<div>
									<label
										htmlFor="email"
										className="block text-sm font-medium text-custom-dark mb-1"
									>
										Email Address
									</label>
									<input
										type="email"
										id="email"
										name="email"
										value={formData.email}
										onChange={handleChange}
										className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-custom-primary/50 text-custom-dark"
										placeholder="john@example.com"
										required
									/>
								</div>
							</div>

							<div>
								<label
									htmlFor="company"
									className="block text-sm font-medium text-custom-dark mb-1"
								>
									Company Name
								</label>
								<input
									type="text"
									id="company"
									name="company"
									value={formData.company}
									onChange={handleChange}
									className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-custom-primary/50 text-custom-dark"
									placeholder="Your Company"
								/>
							</div>

							<div>
								<label
									htmlFor="service"
									className="block text-sm font-medium text-custom-dark mb-1"
								>
									Service You're Interested In
								</label>
								<select
									id="service"
									name="service"
									value={formData.service}
									onChange={handleChange}
									className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-custom-primary/50 text-custom-dark"
									required
									defaultValue=""
								>
									<option value="" disabled>
										Select a service
									</option>
									<option value="erp">ERP Solutions</option>
									<option value="crm">CRM Implementation</option>
									<option value="web">Web Development</option>
									<option value="digital">Digital Marketing</option>
									<option value="seo">SEO</option>
									<option value="design">Graphic Design</option>
									<option value="gmb">Google My Business</option>
									<option value="software">Software Development</option>
									<option value="mobile">Mobile Applications</option>
									<option value="other">Other</option>
								</select>
							</div>

							<div>
								<label
									htmlFor="message"
									className="block text-sm font-medium text-custom-dark mb-1"
								>
									Tell Us About Your Project
								</label>
								<textarea
									id="message"
									name="message"
									value={formData.message}
									onChange={handleChange}
									rows={4}
									className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 text-custom-dark focus:ring-custom-primary/50"
									placeholder="Brief description of your project or requirements..."
								></textarea>
							</div>

							<Button
								type="submit"
								className="w-full btn-primary py-6"
								disabled={isSubmitting}
							>
								{isSubmitting ? "Sending..." : "Submit Request"}
							</Button>

							<p className="text-xs text-center text-custom-dark/60">
								We respect your privacy. We'll never share your information.
							</p>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
};

export default CTA;
