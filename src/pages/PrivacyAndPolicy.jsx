import { useState, useEffect, useRef } from "react";
import {
	motion,
	useInView,
	useScroll,
	useTransform,
	AnimatePresence,
} from "framer-motion";
import {
	Shield,
	Scale,
	FileText,
	CreditCard,
	Code2,
	Users,
	Globe,
	AlertTriangle,
	Gavel,
	Mail,
	ExternalLink,
	ChevronDown,
	CheckCircle,
	Clock,
	Lock,
	Briefcase,
	ArrowUp,
	Menu,
	X,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "./ScrollToTop";
import ScrollNavigator from "../components/ScrollNavigator";

// const privacySections = [
// 	{
// 		id: "info-collection",
// 		number: "01",
// 		icon: Users,
// 		title: "Information We Collect",
// 		subtitle: "What data we gather from you",
// 		points: [
// 			"Personal details: Name, job title, and business information.",
// 			"Contact data: Email address, phone number, and service requirements.",
// 			"Demographics: Location, preferences, and specific interests.",
// 			"Technical data: IP address, browser type, and device information.",
// 			"Engagement: Information from customer surveys, offers, or inquiries.",
// 		],
// 	},
// 	{
// 		id: "data-usage",
// 		number: "02",
// 		icon: FileText,
// 		title: "How We Use Information",
// 		subtitle: "The purpose behind our data processing",
// 		points: [
// 			"Internal record keeping and service improvement.",
// 			"Providing customized digital marketing and web solutions.",
// 			"Responding to your inquiries and scheduling consultations.",
// 			"Sending promotional updates and marketing materials (if opted-in).",
// 			"Running targeted advertising and remarketing campaigns.",
// 			"Enhancing website experience via user behavior analysis.",
// 		],
// 	},
// 	{
// 		id: "tracking",
// 		number: "03",
// 		icon: Globe,
// 		title: "Cookies & Tracking",
// 		subtitle: "Technologies we use for optimization",
// 		points: [
// 			"Google Analytics: Used for traffic analysis and site performance.",
// 			"Ads Tracking: Google & Meta Ads for remarketing and conversions.",
// 			"Microsoft Clarity: Behavior analysis via heatmaps and recordings.",
// 			"User Control: You can manage cookie preferences in your browser.",
// 		],
// 	},
// 	{
// 		id: "data-sharing",
// 		number: "04",
// 		icon: ExternalLink,
// 		title: "Data Sharing",
// 		subtitle: "Who has access to your data",
// 		points: [
// 			"Zero-Sale Policy: We never sell, rent, or trade your personal data.",
// 			"Trusted Partners: Limited data shared with Google and Meta for tools.",
// 			"Service Improvement: Analytics shared only with authorized platforms.",
// 		],
// 	},
// 	{
// 		id: "security",
// 		number: "05",
// 		icon: Lock,
// 		title: "Data Security",
// 		subtitle: "How we keep your records safe",
// 		points: [
// 			"Physical Safeguards: Secure storage and access-controlled facilities.",
// 			"Electronic Security: Advanced encryption for data in transit and rest.",
// 			"Managerial Procedures: Internal protocols to prevent unauthorized access.",
// 		],
// 	},
// 	{
// 		id: "your-rights",
// 		number: "06",
// 		icon: Shield,
// 		title: "Your Legal Rights",
// 		subtitle: "Your control over your information",
// 		points: [
// 			"Access & Correction: Request a copy or fix your personal data.",
// 			"Deletion: Request the permanent removal of your information.",
// 			"Opt-Out: Unsubscribe from marketing communications at any time.",
// 		],
// 	},
// ];
function ParticleField() {
	return (
		<div className="absolute inset-0 overflow-hidden pointer-events-none">
			{[...Array(20)].map((_, i) => (
				<motion.div
					key={i}
					className="absolute rounded-full"
					style={{
						width: Math.random() * 3 + 1,
						height: Math.random() * 3 + 1,
						left: `${Math.random() * 100}%`,
						top: `${Math.random() * 100}%`,
						backgroundColor:
							i % 3 === 0 ? "#F5C842" : i % 3 === 1 ? "#C9973A" : "#8B6914",
						opacity: Math.random() * 0.4 + 0.1,
					}}
					animate={{
						y: [0, -30, 0],
						opacity: [0.1, 0.5, 0.1],
					}}
					transition={{
						duration: Math.random() * 6 + 4,
						repeat: Infinity,
						delay: Math.random() * 4,
						ease: "easeInOut",
					}}
				/>
			))}
		</div>
	);
}

function GoldenDivider() {
	return (
		<div className="flex items-center gap-3 my-4 md:my-6">
			<div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent" />
			<div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
			<div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent" />
		</div>
	);
}

function SectionCard({ section, index }) {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, margin: "-10%" });
	const Icon = section.icon;

	// Animation variants for the container
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
				delayChildren: 0.3,
			},
		},
	};

	// Animation variants for individual points
	const itemVariants = {
		hidden: { opacity: 0, y: 15, scale: 0.95 },
		visible: {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: { type: "spring", stiffness: 100 },
		},
	};

	return (
		<motion.div
			ref={ref}
			id={section.id}
			initial="hidden"
			animate={isInView ? "visible" : "hidden"}
			variants={containerVariants}
			className="group relative mb-8"
		>
			{/* Decorative Glow behind the card */}
			<div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600/20 to-yellow-900/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-1000"></div>

			<div className="relative bg-[#0d0b06] border border-yellow-900/30 rounded-3xl overflow-hidden">
				{/* Header Section with Glass Effect */}
				<div className="p-6 md:p-8 border-b border-yellow-900/20 bg-gradient-to-br from-yellow-500/[0.03] to-transparent">
					<div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
						<div className="flex items-center gap-4">
							<div className="relative">
								<div className="absolute inset-0 bg-yellow-500/20 blur-lg rounded-full"></div>
								<div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1a1508] to-[#0d0b06] border border-yellow-600/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
									<Icon size={28} className="text-yellow-400" />
								</div>
							</div>
							<div>
								<span className="text-[10px] font-black text-yellow-600 tracking-[0.3em] uppercase mb-1 block">
									Clause {section.number}
								</span>
								<h2 className="text-2xl md:text-3xl font-black text-white group-hover:text-yellow-400 transition-colors duration-300">
									{section.title}
								</h2>
							</div>
						</div>

						<div className="hidden md:block">
							<p className="text-xs text-yellow-700 font-medium italic border-l-2 border-yellow-800/50 pl-4">
								{section.subtitle}
							</p>
						</div>
					</div>
				</div>

				{/* Content Body: Responsive Grid */}
				<div className="p-6 md:p-8">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						{section.points.map((point, i) => (
							<motion.div
								key={i}
								variants={itemVariants}
								whileHover={{
									y: -3,
									backgroundColor: "rgba(245, 200, 66, 0.05)",
								}}
								className="group/item relative p-4 rounded-2xl border border-yellow-900/10 bg-yellow-500/[0.01] transition-all duration-300"
							>
								<div className="flex gap-4">
									<div className="mt-1">
										<div className="w-5 h-5 rounded-full bg-yellow-900/30 flex items-center justify-center border border-yellow-700/30 group-hover/item:border-yellow-500 transition-colors">
											<CheckCircle size={10} className="text-yellow-500" />
										</div>
									</div>
									<p className="text-sm md:text-base text-yellow-100/70 leading-relaxed group-hover/item:text-yellow-100 transition-colors">
										{point}
									</p>
								</div>

								{/* Subtle bottom line accent */}
								<div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-yellow-500/0 to-transparent group-hover/item:via-yellow-500/40 transition-all duration-500"></div>
							</motion.div>
						))}
					</div>
				</div>

				{/* Card Footer Watermark */}
				<div className="absolute top-4 right-8 opacity-[0.03] pointer-events-none select-none">
					<span className="text-8xl font-black text-white italic">
						{section.number}
					</span>
				</div>
			</div>
		</motion.div>
	);
}

function PolicyHighlights() {
	const highlights = [
		{
			title: "Transparent Pricing",
			desc: "No hidden costs or surprise invoices.",
			icon: CreditCard,
		},
		{
			title: "IP Ownership",
			desc: "You own the code once final payment is cleared.",
			icon: Lock,
		},
		{
			title: "Data Security",
			desc: "Industry-standard encryption for all client data.",
			icon: Shield,
		},
	];

	return (
		<div className="max-w-6xl mx-auto px-5 mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
			{highlights.map((h, i) => (
				<motion.div
					key={i}
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ delay: i * 0.1 }}
					className="p-6 rounded-2xl bg-[#1a1508] border border-yellow-900/30 text-center hover:border-yellow-500/50 transition-colors"
				>
					<div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-yellow-500/20">
						<h.icon size={22} className="text-yellow-400" />
					</div>
					<h4 className="text-yellow-400 font-bold mb-2">{h.title}</h4>
					<p className="text-xs text-yellow-100/50 leading-relaxed">{h.desc}</p>
				</motion.div>
			))}
		</div>
	);
}

function TrustBadges() {
	const items = [
		{ label: "Data Privacy", sub: "GDPR Compliant", icon: Shield },
		{ label: "Secure Payments", sub: "PCI-DSS Level 1", icon: Lock },
		{ label: "Legal Support", sub: "Jurisdiction: India", icon: Gavel },
		{ label: "Up time", sub: "99.9% Service SLA", icon: Clock },
	];

	return (
		<div className="max-w-6xl mx-auto px-5 mb-12">
			<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
				{items.map((item, i) => (
					<div
						key={i}
						className="p-4 rounded-2xl border border-yellow-900/20 bg-yellow-500/[0.02] flex flex-col items-center text-center group hover:bg-yellow-500/[0.05] transition-colors"
					>
						<item.icon
							size={20}
							className="text-yellow-600 mb-2 group-hover:text-yellow-400 transition-colors"
						/>
						<h5 className="text-[12px] md:text-[14px] font-bold text-yellow-500 uppercase tracking-tighter">
							{item.label}
						</h5>
						<p className="text-[10px] md:text-[13px] text-yellow-700">
							{item.sub}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}

function TrustBar() {
	const badges = [
		{ label: "Secure Payments", sub: "SSL Encrypted", icon: Lock },
		{ label: "Legal Compliance", sub: "Law of India", icon: Gavel },
		{ label: "24/7 Support", sub: "Ticket System", icon: Users },
	];

	return (
		<div className="max-w-6xl mx-auto px-5 py-12 border-t border-yellow-900/20 mt-12">
			<div className="grid grid-cols-2 md:grid-cols-3 gap-8 opacity-60">
				{badges.map((b, i) => (
					<div key={i} className="flex flex-col items-center text-center gap-2">
						<b.icon size={20} className="text-yellow-600" />
						<div>
							<p className="text-[10px] font-bold uppercase tracking-widest text-yellow-500">
								{b.label}
							</p>
							<p className="text-[9px] text-yellow-700">{b.sub}</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}


const privacySections = [
  {
    id: "info-collection",
    number: "01",
    icon: Users,
    title: "Information We Collect",
    points: [
      "Name and job title",
      "Contact info: Email & Phone",
      "Business service requirements",
      "Demographics: Location & Interests",
      "Website usage & IP data"
    ],
  },
  {
    id: "data-usage",
    number: "02",
    icon: FileText,
    title: "How We Use Information",
    points: [
      "Internal record keeping",
      "Improving digital marketing",
      "Responding to consultations",
      "Promotional emails (Opt-in)",
      "Behavior-based customization"
    ],
  },
  {
    id: "tracking",
    number: "03",
    icon: Globe,
    title: "Tracking Technologies",
    points: [
      "Google Analytics traffic data",
      "Google & Meta remarketing",
      "Microsoft Clarity heatmaps",
      "Browser-level cookie control"
    ],
  },
  // ... add the rest of your points here following this same pattern
];
// 1. The individual "Bento Box" cards
function PrivacyCard({ section }) {
  const Icon = section.icon;
  return (
    <motion.div
      id={section.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 md:p-8 mb-6 hover:border-yellow-500/30 transition-all duration-500"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
          <Icon size={20} className="text-yellow-500" />
        </div>
        <h3 className="text-xl font-bold text-white tracking-tight">{section.title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {section.points.map((point, i) => (
          <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs text-gray-400">
            • {point}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// 2. The small status pills for the sidebar
// function StatusItem({ label, value, color }) {
//   return (
//     <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
//       <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">{label}</span>
//       <span className={`text-[10px] font-mono text-yellow-500`}>{value}</span>
//     </div>
//   );
// }

// Helper for Mouse-Following Spotlight (Paste this above the component)
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = ev => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);
  return mousePosition;
};

// 1. The ultra-impressive Cinematic Card
function CinematicPrivacyCard({ section, index }) {
  const Icon = section.icon;
  const cardRef = useRef(null);
  const { x, y } = useMousePosition();
  const [rect, setRect] = useState(null);

  useEffect(() => {
    if (cardRef.current) setRect(cardRef.current.getBoundingClientRect());
  }, []);

  const spotX = rect ? x - rect.left : 0;
  const spotY = rect ? y - rect.top : 0;

  return (
    <motion.div
      ref={cardRef}
      id={section.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="group relative bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-8 md:p-12 mb-8 overflow-hidden hover:border-yellow-500/30 transition-all duration-700"
    >
      {/* 1. Mouse Spotlight Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at ${spotX}px ${spotY}px, rgba(245, 200, 66, 0.08), transparent 80%)`
        }}
      />

      {/* 2. Top Banner: Technical Spec style */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/5">
        <div className="flex items-center gap-5">
          <div className="relative">
             <div className="absolute inset-0 bg-yellow-500/20 blur-xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
             <div className="relative w-16 h-16 rounded-2xl bg-black border border-yellow-600/30 flex items-center justify-center">
               <Icon size={32} className="text-yellow-400" />
             </div>
          </div>
          <div>
            <p className="text-[10px] font-mono text-yellow-600 tracking-[0.3em] uppercase mb-1">Module {section.number}</p>
            <h3 className="text-3xl font-black text-white tracking-tighter group-hover:text-yellow-400 transition-colors">{section.title}</h3>
          </div>
        </div>
        <div className="flex gap-2 items-center text-[10px] font-bold text-gray-600 uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/10">
           <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Certified
        </div>
      </div>

      {/* 3. The Content: Pro-Style Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {section.points.map((point, i) => (
          <div key={i} className="group/item relative p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-yellow-500/[0.03] transition-colors">
            <div className="flex gap-4">
              <CheckCircle size={16} className="text-yellow-500 mt-1 flex-shrink-0 opacity-50 group-hover/item:opacity-100" />
              <p className="text-sm md:text-base text-gray-300 leading-relaxed group-hover/item:text-white transition-colors">
                {point}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Large Background Watermark */}
      <div className="absolute bottom-[-20px] right-8 pointer-events-none select-none">
        <span className="text-[12rem] font-black leading-none bg-gradient-to-b from-white/[0.02] to-transparent bg-clip-text text-transparent italic">
          {section.number}
        </span>
      </div>
    </motion.div>
  );
}


export default function PrivacyAndPolicy() {
  const [activeSection, setActiveSection] = useState("info-collection");
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Handle intersection observer to track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 } // Must be 50% visible to trigger
    );

    privacySections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 120, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-yellow-500/20" style={{ fontFamily: "'poppins'" }}>
        <Navbar/>
        <ScrollToTop/>
        <ScrollNavigator/>
      
      {/* Cinematic Top Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-white/5 z-[100] overflow-hidden">
        <motion.div className="h-full bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-700" style={{ scaleX, transformOrigin: "0%" }} />
      </div>

      {/* Particle Field background (From previous setup) */}
      <div className="fixed inset-0 z-0">
        <ParticleField />
      </div>

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-12 pt-32 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT: Cinematic Status Tracker (Sticky) */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit space-y-12">
            <div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6">
                 <Shield size={16} className="text-yellow-500" />
                 <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em]">Official Protocol</span>
              </motion.div>
              <h1 className="text-6xl font-black tracking-tight leading-none italic uppercase">
                Privacy<br /><span className="text-yellow-500 ml-10">Center</span>
              </h1>
              <p className="text-gray-500 text-sm leading-relaxed max-w-sm mt-6">
                Official data handling documentation and security specifications for TechKrishiv clients and partners.
              </p>
            </div>

            {/* LIVE DATA STATUS */}
            <div className="space-y-3 p-6 border border-white/5 rounded-3xl bg-white/[0.01]">
               <h4 className="text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-4">Core Specifications</h4>
               <StatusItem label="Data Encryption" value="AES-256 SSL" icon={Lock} />
               <StatusItem label="Data Sale" value="0.00% Zero Tolerance" icon={FileText} />
               <StatusItem label="Status" value="Live & Compliant" icon={Shield} />
            </div>

            {/* DYNAMIC PROGRESS NAV */}
            <nav className="flex flex-col gap-1.5 border-t border-white/5 pt-8">
              {privacySections.map(s => {
                const isActive = activeSection === s.id;
                return (
                  <button 
                    key={s.id} 
                    onClick={() => scrollTo(s.id)} 
                    className={`group flex items-center gap-4 text-left p-3 rounded-xl transition-all ${isActive ? 'bg-yellow-500/10' : 'hover:bg-white/5'}`}
                  >
                    <span className={`font-mono text-[11px] ${isActive ? 'text-yellow-500' : 'text-gray-700 group-hover:text-gray-500'}`}>
                      {s.number}
                    </span>
                    <span className={`text-xs font-bold uppercase tracking-widest ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>
                      {s.title}
                    </span>
                    {isActive && <motion.div layoutId="activePill" className="w-1.5 h-1.5 rounded-full bg-yellow-500 ml-auto" />}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* RIGHT: CINEMATIC CONTENT TILES */}
          <div className="lg:col-span-8">
            {privacySections.map((section, index) => (
              <CinematicPrivacyCard key={section.id} section={section} index={index} />
            ))}
            
            {/* The Final Sign-off: Bento Grid Style */}
            <footer className="mt-16 p-12 rounded-[2.5rem] bg-gradient-to-br from-[#161007] to-black border border-yellow-800/20 text-center relative overflow-hidden">
               <div className="absolute inset-0 bg-yellow-500/5 blur-3xl opacity-30" />
               <Mail size={48} className="text-yellow-500 mx-auto mb-6 relative z-10" />
               <h2 className="text-3xl font-bold mb-4 text-white relative z-10">Privacy Concerns?</h2>
               <p className="text-gray-400 max-w-sm mx-auto mb-10 text-sm relative z-10">Direct your data audits and inquiries to our Data Compliance Officer.</p>
               <a href="mailto:info@techkrishiv.com" className="px-12 py-5 bg-yellow-500 text-black font-black rounded-full hover:bg-yellow-400 transition-all inline-block text-sm uppercase tracking-widest relative z-10">
                 Request Data Audit
               </a>
            </footer>
          </div>

        </div>
      </div>
      <TrustBadges/>
      <TrustBar/>
      <Footer/>
    </div>
  );
}

// 2. Updated Helper Status Item with Icons
function StatusItem({ label, value, icon: Icon }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
      <div className="w-8 h-8 rounded-lg bg-yellow-500/5 flex items-center justify-center border border-yellow-500/10">
         <Icon size={16} className="text-yellow-600" />
      </div>
      <div>
        <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-0.5">{label}</p>
        <p className="text-xs font-bold text-yellow-500">{value}</p>
      </div>
    </div>
  );
}

// export default function PrivacyAndPolicy() {
//   const scrollTo = (id) => {
//     const el = document.getElementById(id);
//     if (el) window.scrollTo({ top: el.offsetTop - 100, behavior: "smooth" });
//   };

//   return (
//     <div className="min-h-screen bg-[#050505] text-white selection:bg-yellow-500/30">
//       <div className="max-w-7xl mx-auto px-6 pt-24 pb-24">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
//           {/* LEFT: DASHBOARD SIDEBAR (Sticky) */}
//           <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-8">
//             <div>
//               <h1 className="text-5xl font-black tracking-tighter mb-4 italic uppercase">
//                 Privacy<br /><span className="text-yellow-500">Protocol</span>
//               </h1>
//               <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
//                 Official data handling documentation for TechKrishiv clients and partners.
//               </p>
//             </div>

//             {/* Quick Status Stats */}
//             <div className="space-y-2">
//                <StatusItem label="Encryption" value="SSL/TLS 1.3" />
//                <StatusItem label="Data Sale" value="0% Percentage" />
//                <StatusItem label="Status" value="Live & Secure" />
//             </div>

//             {/* Navigation Menu */}
//             <nav className="flex flex-col gap-3 border-t border-white/5 pt-6">
//               {privacySections.map(s => (
//                 <button 
//                   key={s.id} 
//                   onClick={() => scrollTo(s.id)} 
//                   className="text-left text-[11px] font-bold uppercase tracking-widest text-gray-500 hover:text-yellow-500 transition-colors"
//                 >
//                   {s.number}. {s.title}
//                 </button>
//               ))}
//             </nav>
//           </div>

//           {/* RIGHT: CONTENT TILES */}
//           <div className="lg:col-span-8">
//             {privacySections.map((section) => (
//               <PrivacyCard key={section.id} section={section} />
//             ))}
            
//             {/* Professional Sign-off */}
//             <footer className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-yellow-500/5 to-transparent border border-yellow-900/20 text-center">
//               <p className="text-gray-500 text-xs mb-4 italic">Version 2026.1 - Subject to global privacy standards.</p>
//               <p className="text-yellow-500 font-bold">info@techkrishiv.com</p>
//             </footer>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }