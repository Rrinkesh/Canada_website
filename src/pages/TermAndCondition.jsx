import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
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
  X
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollNavigator from "../components/ScrollNavigator";
import ScrollToTop from "./ScrollToTop";

const sections = [
  {
    id: "use-of-website",
    number: "01",
    icon: Globe,
    title: "Use of Website",
    subtitle: "Guidelines for accessing our platform",
    points: [
      "Content is provided for general information and legitimate business purposes only.",
      "All use must be lawful and must not be harmful to the website, its services, or other users.",
    ],
  },
  {
    id: "services",
    number: "02",
    icon: Briefcase,
    title: "Services",
    subtitle: "What we offer at TechKrishiv",
    points: [
      "Digital Marketing — SEO, Paid Ads, Social Media Management & Lead Generation.",
      "Website Design & Development tailored to your business needs.",
      "Custom Software Development for scalable, modern solutions.",
      "CRM & ERP Solutions to streamline your business operations.",
      "Mobile Application Development for iOS and Android platforms.",
      "No guaranteed results are promised due to external market and algorithmic factors beyond our control.",
    ],
  },
  {
    id: "project-scope",
    number: "03",
    icon: Code2,
    title: "Project Scope & Delivery",
    subtitle: "Timelines, deliverables and expectations",
    points: [
      "Deliverables and timelines are clearly defined in signed project agreements.",
      "Any work beyond the agreed scope may be subject to additional charges.",
      "Timelines are contingent on timely client inputs, feedback, and approvals.",
    ],
  },
  {
    id: "payments",
    number: "04",
    icon: CreditCard,
    title: "Payments & Refund Policy",
    subtitle: "Our financial terms and conditions",
    points: [
      "All payments are to be made as per the terms agreed upon in the project contract.",
      "No full refund will be issued once the project has commenced.",
      "Partial refunds may be considered based on the volume of work already completed.",
      "Refund requests must be submitted within 15 days of the project start date.",
    ],
  },
  {
    id: "intellectual-property",
    number: "05",
    icon: Lock,
    title: "Intellectual Property",
    subtitle: "Ownership and rights",
    points: [
      "Full ownership of project deliverables is transferred to the client upon receipt of complete payment.",
      "TechKrishiv reserves the right to showcase completed projects in our portfolio and marketing materials.",
    ],
  },
  {
    id: "client-responsibilities",
    number: "06",
    icon: Users,
    title: "Client Responsibilities",
    subtitle: "Your obligations to us",
    points: [
      "Clients are responsible for providing accurate, complete, and timely information required for project execution.",
      "All use of our services must comply with applicable laws and regulations.",
    ],
  },
  {
    id: "third-party",
    number: "07",
    icon: Globe,
    title: "Third-Party Tools",
    subtitle: "External platforms and integrations",
    points: [
      "Our services may utilize third-party platforms including Google, Meta, APIs, and other tools.",
      "TechKrishiv holds no responsibility for downtime, policy changes, or issues arising from third-party services.",
    ],
  },
  {
    id: "liability",
    number: "08",
    icon: AlertTriangle,
    title: "Limitation of Liability",
    subtitle: "Our scope of responsibility",
    points: [
      "TechKrishiv is not liable for any indirect losses, project delays, or outcomes resulting from external factors, including client-side delays or third-party failures.",
    ],
  },
  {
    id: "governing-law",
    number: "09",
    icon: Gavel,
    title: "Governing Law",
    subtitle: "Jurisdiction and legal framework",
    points: [
      "These Terms & Conditions are governed by and construed in accordance with the laws of India.",
    ],
  },
];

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
            backgroundColor: i % 3 === 0 ? "#F5C842" : i % 3 === 1 ? "#C9973A" : "#8B6914",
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
      transition: { type: "spring", stiffness: 100 } 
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
                whileHover={{ y: -3, backgroundColor: "rgba(245, 200, 66, 0.05)" }}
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
    { title: "Transparent Pricing", desc: "No hidden costs or surprise invoices.", icon: CreditCard },
    { title: "IP Ownership", desc: "You own the code once final payment is cleared.", icon: Lock },
    { title: "Data Security", desc: "Industry-standard encryption for all client data.", icon: Shield },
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
          <div key={i} className="p-4 rounded-2xl border border-yellow-900/20 bg-yellow-500/[0.02] flex flex-col items-center text-center group hover:bg-yellow-500/[0.05] transition-colors">
            <item.icon size={20} className="text-yellow-600 mb-2 group-hover:text-yellow-400 transition-colors" />
            <h5 className="text-[12px] md:text-[14px] font-bold text-yellow-500 uppercase tracking-tighter">{item.label}</h5>
            <p className="text-[10px] md:text-[13px] text-yellow-700">{item.sub}</p>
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
              <p className="text-[10px] font-bold uppercase tracking-widest text-yellow-500">{b.label}</p>
              <p className="text-[9px] text-yellow-700">{b.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TermsAndConditions() {
  const [activeSection, setActiveSection] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom > 200) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div
      className="min-h-screen text-yellow-100 selection:bg-yellow-500/30"
      style={{
        background: "linear-gradient(135deg, #080603 0%, #0e0b04 40%, #100d05 70%, #080603 100%)",
        fontFamily: "'poppins'",
      }}
    >
       <Navbar/> 
       <ScrollToTop/>
       <ScrollNavigator/>

      

      {/* Hero Section */}
      <header className="relative pt-32 pb-12 px-6 overflow-hidden">
        <ParticleField />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-yellow-700/40 bg-yellow-900/20 mb-6"
          >
            <Scale size={12} className="text-yellow-500" />
            <span className="text-[10px] text-yellow-500/90 tracking-[0.2em] uppercase font-bold">Agreement</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-7xl font-black mb-4 tracking-tight bg-gradient-to-b from-yellow-200 via-yellow-500 to-yellow-700 bg-clip-text text-transparent">
            Terms & Conditions
          </h1>
          
          <p className="text-sm md:text-base text-yellow-200/50 max-w-xl mx-auto leading-relaxed">
            Welcome to <span className="text-yellow-400">TechKrishiv</span>. By using our platform, you agree to the legal framework outlined below.
          </p>
        </div>
      </header>
      <PolicyHighlights />

      {/* Main Content Layout */}
      <div className="max-w-6xl mx-auto px-5 md:px-10 pb-24">
        <div className="flex flex-col xl:flex-row gap-10">
          
          {/* Table of Contents - Sidebar on Desktop, Hidden/Drawer on Mobile */}
          <aside className="hidden xl:block w-64 flex-shrink-0">
            <div className="sticky top-28 bg-[#1a1508]/50 backdrop-blur-md border border-yellow-900/30 rounded-2xl p-6">
              <h3 className="text-xs font-bold text-yellow-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                <FileText size={14}/> Navigation
              </h3>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => scrollTo(s.id)}
                    className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all duration-300 ${
                      activeSection === s.id
                        ? "bg-yellow-500/10 text-yellow-300 border border-yellow-500/20"
                        : "text-yellow-700 hover:text-yellow-400"
                    }`}
                  >
                    <span className="opacity-40 font-mono">{s.number}</span>
                    <span className="font-medium">{s.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Clauses List */}
          <main className="flex-1 space-y-6">
            {sections.map((section, index) => (
              <SectionCard key={section.id} section={section} index={index} />
            ))}
          </main>
        </div>
      </div>

      <TrustBadges />

      <TrustBar />
      

      {/* Footer Card */}
      <footer className="max-w-5xl mx-auto px-5 pb-20">
        <div className="bg-[#161007] border border-yellow-800/30 rounded-[2rem] p-8 md:p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-16 h-16 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="text-yellow-500" size={28} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-4">Have Questions?</h2>
            <p className="text-yellow-700 max-w-md mx-auto mb-8 text-sm md:text-base">
              If any part of these terms is unclear, our legal and support teams are here to help.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:info@techkrishiv.com" className="w-full sm:w-auto px-8 py-3 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 text-sm">
                <Mail size={16} /> info@techkrishiv.com
              </a>
              <a href="https://techkrishiv.com" className="w-full sm:w-auto px-8 py-3 border border-yellow-700 text-yellow-500 font-bold rounded-xl hover:bg-yellow-900/30 transition-colors flex items-center justify-center gap-2 text-sm">
                Visit Website <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
        <p className="text-center mt-10 text-[10px] text-yellow-900 uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} TechKrishiv &bull; Built for the Future
        </p>
      </footer>

      {/* Back to Top */}
      {/* <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 w-12 h-12 bg-yellow-500 text-black rounded-full shadow-2xl flex items-center justify-center z-50 hover:bg-yellow-400"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence> */}

      <Footer/>
    </div>
  );
}