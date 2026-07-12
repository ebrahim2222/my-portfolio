import { useState, useEffect, useRef, type ReactNode } from "react";
import { Github, Linkedin, Mail, Download, ExternalLink, Menu, X, Smartphone, MapPin, Calendar, Globe } from "lucide-react";

// ─── data ────────────────────────────────────────────────────────────────────

const personalInfo = {
  email: "elbitawy@gmail.com",
  phone: "+201013713862",
  location: "Cairo, Egypt",
  github: "https://github.com/ebrahim2222",
  linkedin: "https://www.linkedin.com/in/ebrahim-el-bitawy/",
  portfolio: "https://ebrahim2222.github.io/portofolio/index.html",
  cv: "/Ebrahim-El-Bitawy-CV.pdf",
};

const techStack = [
  { name: "Flutter", color: "#54C5F8" },
  { name: "Dart", color: "#0175C2" },
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#E5E7EB" },
  { name: "Firebase", color: "#FFCA28" },
  { name: "BLoC / Cubit", color: "#4F8CFF" },
  { name: "Provider", color: "#8B5CF6" },
  { name: "GetX", color: "#9C27B0" },
  { name: "Riverpod", color: "#22D3EE" },
  { name: "REST API", color: "#10B981" },
  { name: "Dio", color: "#4F8CFF" },
  { name: "OpenAPI", color: "#85EA2D" },
  { name: "SQLite", color: "#6E9FC4" },
  { name: "Hive", color: "#F5A623" },
  { name: "Agora", color: "#1890FF" },
  { name: "WebSocket", color: "#8B5CF6" },
  { name: "Google Maps", color: "#4285F4" },
  { name: "Git", color: "#F05032" },
  { name: "CI/CD", color: "#A3A3A3" },
  { name: "Fastlane", color: "#d4d4d4" },
  { name: "Android", color: "#3DDC84" },
  { name: "iOS", color: "#A3A3A3" },
  { name: "Figma", color: "#F24E1E" },
  { name: "Play Store", color: "#3DDC84" },
  { name: "App Store", color: "#007AFF" },
];

const experiences = [
  {
    company: "Remote Contract Projects",
    role: "Flutter Developer / Frontend Web Developer",
    duration: "January 2025 – Present",
    location: "Remote",
    description: "Building mobile and web applications for Saudi Vision 2030-aligned initiatives, including frontend delivery for the Saudi Ministry of Agriculture and other high-visibility web experiences.",
    achievements: [
      "Worked as a Flutter developer on the Namoa project for the Saudi Ministry of Agriculture",
      "Contributed responsive, scalable mobile features with a focus on performance and UX",
      "Collaborated closely with backend and design teams to ship production-ready functionality",
      "Delivered modern frontend experiences using React and Next.js for Vision 2030 web projects",
      "Implemented responsive, accessible, and optimized interfaces for large public-facing products",
    ],
    tags: ["Flutter", "React", "Next.js", "Frontend", "Responsive Design", "Accessibility", "Saudi Vision 2030"],
  },
  {
    company: "Hadaf Solution",
    role: "Flutter Developer",
    duration: "March 2024 – January 2025",
    location: "Maadi, Egypt",
    description: "Working on enterprise mobile applications and ERP systems using Flutter. Responsible for translating business requirements into reliable cross-platform products while maintaining application quality, architecture, automation, and delivery workflows.",
    achievements: [
      "Develop enterprise ERP systems using Flutter for Android and iOS",
      "Use dependency injection with Injectable and OpenAPI-generated service integrations",
      "Work within Agile methodologies to deliver projects on schedule",
      "Improve CI/CD pipelines and application automation workflows",
      "Fix production bugs and maintain high application quality before releases",
      "Collaborate with product, backend, QA, and business teams",
    ],
    tags: ["Flutter", "Dart", "Injectable", "OpenAPI", "REST API", "ERP", "CI/CD", "Agile"],
  },
  {
    company: "SDEX Company",
    role: "Mobile Developer",
    duration: "January 2023 – Present",
    location: "Nasr City, Egypt / Remote",
    description: "Developing and maintaining high-quality mobile applications across food delivery, education, e-commerce, and business platforms.",
    achievements: [
      "Build and maintain large-scale food delivery and marketplace applications",
      "Publish applications successfully on Google Play and Apple App Store",
      "Manage complex state with Provider, BLoC, and other state-management strategies",
      "Integrate REST APIs and backend services with Dio",
      "Deliver regular production updates based on user feedback and analytics",
      "Support Android and iOS releases with distributed cross-functional teams",
    ],
    tags: ["Flutter", "Dart", "BLoC", "Provider", "Firebase", "REST API", "Dio", "Google Play", "App Store"],
  },
  {
    company: "Engaz Technology Company",
    role: "Flutter Developer",
    duration: "March 2022 – December 2022",
    location: "Giza, Egypt",
    description: "Developed large-scale Flutter applications and added new functionality to existing production applications.",
    achievements: [
      "Developed large-scale cross-platform applications with Flutter",
      "Added new features and improved existing production screens",
      "Integrated APIs and third-party backend services",
      "Fixed bugs and improved application stability",
      "Built responsive and adaptive mobile interfaces",
    ],
    tags: ["Flutter", "Dart", "Android", "iOS", "REST API", "Responsive Design", "Firebase"],
  },
  {
    company: "AppNormal Company",
    role: "Mobile Developer",
    duration: "December 2020 – February 2022",
    location: "Tanta, Egypt",
    description: "Worked on mobile products with a focus on secure authentication, responsive interfaces, live-streaming experiences, and cross-platform development.",
    achievements: [
      "Integrated secure user authentication systems to protect user data",
      "Collaborated closely with UI/UX designers to develop intuitive interfaces",
      "Improved usability for live-streaming mobile sessions",
      "Built responsive interfaces for Android devices",
      "Integrated third-party libraries and backend services",
    ],
    tags: ["Flutter", "Dart", "Authentication", "Live Streaming", "REST API", "Android"],
  },
  {
    company: "Brimore Company",
    role: "Android Developer Intern",
    duration: "July 2020 – December 2020",
    location: "Maadi, Egypt",
    description: "Completed Android development training and contributed to mobile application development practices in a professional product environment.",
    achievements: [
      "Applied Java and Android fundamentals within a professional team",
      "Learned production application architecture (MVVM)",
      "Practiced API integration with Retrofit and local storage with Room/SQLite",
      "Gained experience working within an engineering team environment",
    ],
    tags: ["Android", "Java", "Kotlin", "Retrofit", "Room", "SQLite", "MVVM"],
  },
];

const projects = [
  {
    name: "Saudi Vision 2030",
    category: "Government / National Initiative Platform",
    desc: "A large-scale public-facing platform presenting Saudi Vision 2030 initiatives, programs, and strategic national transformation goals through a polished multilingual web experience.",
    role: "Frontend Web Developer",
    tags: ["React", "Next.js", "Frontend", "Responsive Design", "Accessibility", "Public Platform"],
    color: "#38BDF8",
    type: "web",
    liveUrl: "https://www.vision2030.gov.sa/en",
    featured: false,
  },
  {
    name: "Discover Makkah",
    category: "Web / Tourism Platform",
    desc: "A premium tourism and travel platform for Makkah, Saudi Arabia, offering visitors comprehensive information about the holy city — attractions, guides, services, and local experiences.",
    role: "UI Developer",
    tags: ["UI Development", "Frontend", "Web", "Tourism"],
    color: "#22D3EE",
    type: "web",
    liveUrl: "https://www.discovermakkah.sa/en/",
    featured: true,
  },
  {
    name: "Ok Chat",
    category: "Live Audio / Social Communication",
    desc: "A live-audio social application using Agora technology. Users create audio rooms with up to ten seats, speak in real time, manage room administrators, display speaking animations, and exchange virtual gifts.",
    role: "Flutter Developer",
    tags: ["Flutter", "Agora", "WebSocket", "Real-Time Audio", "Firebase", "Android"],
    color: "#4F8CFF",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.appnormal.ok_chat&pli=1",
    featured: true,
  },
  {
    name: "Jenak",
    category: "Food Delivery Ecosystem",
    desc: "A multi-application food-delivery ecosystem (Customer, Driver, Store) connecting customers, drivers, restaurants, and merchants. Includes real-time order tracking and location services.",
    role: "Flutter Developer",
    tags: ["Flutter", "Google Maps", "BLoC", "Firebase", "REST API", "Android"],
    color: "#F59E0B",
    type: "mobile",
    featured: true,
  },
  {
    name: "Money Master",
    category: "ERP / Financial Management",
    desc: "An enterprise ERP and financial-management system with business wallet functionality and transaction management — giving users a fast mobile interface for financial business operations.",
    role: "Flutter Developer",
    tags: ["Flutter", "ERP", "BLoC", "Dependency Injection", "CI/CD", "Android", "iOS"],
    color: "#10B981",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.accflex.money_master&hl=en",
    featured: false,
  },
  {
    name: "8Orders",
    category: "Food & Grocery Delivery",
    desc: "A food-delivery and grocery-shopping application focused on vegetables, fruits, and everyday products with a polished multi-platform experience.",
    role: "Flutter Developer",
    tags: ["Flutter", "REST API", "Provider", "BLoC", "Firebase", "Google Maps"],
    color: "#EC4899",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/search?q=8orders&c=apps&hl=en",
    featured: false,
  },
  {
    name: "iRecycle",
    category: "Waste Management / Sustainability",
    desc: "A sustainability-focused recycling application helping users participate in eco-friendly waste collection and environmental initiatives through a streamlined mobile experience.",
    role: "Flutter Developer",
    tags: ["Flutter", "Sustainability", "REST API", "Android", "iOS"],
    color: "#16A34A",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=net.hadafsolutions.irecycle&hl=en",
    featured: false,
  },
  {
    name: "iRecycle Business",
    category: "Waste Management / Sustainability",
    desc: "A comprehensive waste-management application for businesses and organizations — scheduling pickups, managing recycling operations, and accessing detailed reports in one platform.",
    role: "Flutter Developer",
    tags: ["Flutter", "REST API", "Scheduling", "Reports", "Android", "iOS"],
    color: "#22C55E",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=hadafsolutions.irecycle.B2B_customer&hl=en",
    featured: false,
  },
  {
    name: "E-asylearn",
    category: "Education / Career Development",
    desc: "A job-focused upskilling platform for users seeking to improve language skills and knowledge of the Danish labour market, with learning tools and career-development features.",
    role: "Flutter Developer",
    tags: ["Flutter", "Education", "REST API", "Media", "Android", "iOS"],
    color: "#8B5CF6",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sdex.easy_learn&hl=en",
    featured: false,
  },
  {
    name: "Souq Mazad",
    category: "Auctions / E-Commerce",
    desc: "An auctions and e-commerce platform helping users display, discover, and trade goods. Delivers reliable bidding experiences and marketplace services on mobile.",
    role: "Flutter Developer",
    tags: ["Flutter", "Auctions", "REST API", "Real-Time Updates", "Android", "iOS"],
    color: "#F97316",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.engazTech.mazad&hl=en",
    featured: false,
  },
  {
    name: "Native Talk Academy",
    category: "Education / School Management",
    desc: "Two connected applications — one for teachers, one for parents — enabling student progress tracking, grade management, image sharing, and voice messages.",
    role: "Flutter Developer",
    tags: ["Flutter", "Audio Recording", "Image Upload", "Firebase", "Android"],
    color: "#06B6D4",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.appnormal.native_talk_academy",
    featured: false,
  },
  {
    name: "iShop",
    category: "E-Commerce / Shopping",
    desc: "A production shopping platform allowing users to browse products, manage shopping activity, and interact with a modern mobile commerce experience.",
    role: "Flutter Developer",
    tags: ["Flutter", "E-Commerce", "REST API", "State Management", "Android", "iOS"],
    color: "#4F8CFF",
    type: "mobile",
    featured: false,
  },
  {
    name: "Cocktail",
    category: "Fashion E-Commerce",
    desc: "A clothing-shopping application for discovering, browsing, and purchasing fashion products through a modern mobile commerce experience.",
    role: "Flutter Developer",
    tags: ["Flutter", "E-Commerce", "REST API", "Android", "iOS"],
    color: "#A78BFA",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sdex.coctail&hl=en",
    featured: false,
  },
  {
    name: "Elmazra3aa",
    category: "Grocery / Tourism Farm Store",
    desc: "A shopping application for fresh food products and packaged goods, built to give customers a smooth mobile buying experience for a tourism farm retail business.",
    role: "Flutter Developer",
    tags: ["Flutter", "E-Commerce", "Retail", "REST API", "Android"],
    color: "#14B8A6",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sdex.touristicFarm&hl=en",
    featured: false,
  },
  {
    name: "Abu Sliem",
    category: "Grocery Delivery",
    desc: "A grocery shopping application focused on everyday food products and convenient ordering through a simple, mobile-first experience.",
    role: "Flutter Developer",
    tags: ["Flutter", "Grocery", "REST API", "Android"],
    color: "#F43F5E",
    type: "mobile",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sdex.abo_sliem",
    featured: false,
  },
  {
    name: "Brimore",
    category: "Social Commerce",
    desc: "A social-commerce application helping users access products, discounts, and offers while supporting the ability to start and manage a business from home.",
    role: "Android Developer Intern",
    tags: ["Android", "Java", "Kotlin", "Retrofit", "Room", "MVVM"],
    color: "#FB923C",
    type: "mobile",
    featured: false,
  },
];

const skills: Record<string, string[]> = {
  "Mobile Development": ["Flutter", "Dart", "Android", "iOS", "Java", "Kotlin", "Material Design", "Responsive Design"],
  "Frontend Web": ["React", "Next.js", "TypeScript", "UI Development", "Responsive Web", "Accessibility"],
  "State Management": ["BLoC / Cubit", "Provider", "GetX", "Riverpod"],
  Architecture: ["Clean Architecture", "MVVM", "MVC", "Repository Pattern", "Dependency Injection", "SOLID"],
  "API & Networking": ["REST APIs", "Dio", "Retrofit", "OpenAPI", "WebSocket", "Pagination", "Interceptors"],
  Databases: ["SQLite", "SQFlite", "Room", "Hive", "Shared Preferences", "Cloud Firestore", "Offline Caching"],
  "Firebase & Cloud": ["Firebase Auth", "FCM", "Cloud Firestore", "Push Notifications", "Analytics", "Crashlytics"],
  "Mobile Features": ["Google Maps", "Geolocation", "Agora", "Real-Time Audio", "File Upload", "Audio Recording"],
  "Delivery & Workflow": ["Git", "CI/CD", "Fastlane", "Google Play Console", "App Store Connect", "Agile", "Code Review"],
};

const achievements = [
  { number: "5+", label: "Years Experience", sub: "Flutter & Mobile" },
  { number: "12+", label: "Production Apps", sub: "Mobile & Web" },
  { number: "6", label: "Teams & Roles", sub: "Startups to Enterprise" },
  { number: "2", label: "App Stores", sub: "Play Store & App Store" },
];

const navLinks = ["About", "Experience", "Projects", "Skills", "Contact"];

// ─── helpers ──────────────────────────────────────────────────────────────────

function useReveal(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="w-4 h-px" style={{ background: "#4F8CFF" }} />
      <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#4F8CFF", fontFamily: "'Inter', sans-serif" }}>
        {children}
      </span>
    </div>
  );
}

function GlassCard({ children, className = "", style = {} }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-2xl border ${className}`}
      style={{ background: "rgba(20,23,28,0.8)", borderColor: "#262A33", backdropFilter: "blur(12px)", ...style }}
    >
      {children}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span
      className="text-xs px-2.5 py-1 rounded-lg border"
      style={{ background: "rgba(255,255,255,0.03)", borderColor: "#262A33", color: "#A3A3A3" }}
    >
      {children}
    </span>
  );
}

// ─── app ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onMouse = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);
  const visibleOthers = showAllProjects ? otherProjects : otherProjects.slice(0, 6);

  const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = contactForm.subject || `Portfolio inquiry from ${contactForm.name}`;
    const body = [
      `Name: ${contactForm.name}`,
      `Email: ${contactForm.email}`,
      `Company: ${contactForm.company || "Not provided"}`,
      "",
      contactForm.message,
    ].join("\n");

    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Mouse glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: `radial-gradient(700px at ${mouse.x}px ${mouse.y}px, rgba(79,140,255,0.04), transparent 70%)` }}
      />

      {/* ── Nav ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(11,13,16,0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid #262A33" : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollTo("hero")}
            className="text-sm font-bold tracking-tight hover:opacity-80 transition-opacity"
            style={{ fontFamily: "'Manrope', sans-serif", color: "#4F8CFF" }}
          >
            Ebrahim El-Bitawy
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button key={link} onClick={() => scrollTo(link)}
                className="text-sm transition-colors duration-200 hover:text-white"
                style={{ color: "#A3A3A3" }}>
                {link}
              </button>
            ))}
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-sm font-medium px-4 py-2 rounded-lg border transition-colors duration-200 hover:bg-[#4F8CFF]/10"
              style={{ borderColor: "rgba(79,140,255,0.4)", color: "#4F8CFF" }}
            >
              Hire Me
            </a>
          </div>

          <button className="md:hidden hover:text-white transition-colors" style={{ color: "#A3A3A3" }} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t px-6 py-6 flex flex-col gap-5" style={{ background: "rgba(11,13,16,0.97)", borderColor: "#262A33" }}>
            {navLinks.map((link) => (
              <button key={link} onClick={() => scrollTo(link)} className="text-sm text-left transition-colors hover:text-white" style={{ color: "#A3A3A3" }}>
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section id="hero" className="relative min-h-screen flex items-center px-6 md:px-10 pt-24 pb-16 max-w-7xl mx-auto">
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(79,140,255,0.09) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)", filter: "blur(60px)" }} />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
          {/* Left */}
          <div>
            <Reveal>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-6"
                style={{ background: "rgba(79,140,255,0.07)", borderColor: "rgba(79,140,255,0.25)" }}
              >
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                <span className="text-xs font-medium" style={{ color: "#4F8CFF" }}>
                  Available for senior Flutter &amp; mobile development opportunities
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1
                className="font-extrabold leading-tight mb-5"
                style={{ fontFamily: "'Manrope', sans-serif", fontSize: "clamp(2rem, 4.5vw, 3.5rem)", letterSpacing: "-0.025em" }}
              >
                <span className="text-white">Senior Flutter Developer</span>
                <br />
                <span style={{ background: "linear-gradient(135deg, #4F8CFF 0%, #8B5CF6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  &amp; Frontend · UI Developer
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="text-sm leading-relaxed mb-7 max-w-lg" style={{ color: "#A3A3A3" }}>
                I am a Flutter and Mobile Engineer with 5+ years of experience building scalable, production-ready applications for Android and iOS. I specialize in enterprise ERP systems, food delivery platforms, e-commerce applications, real-time communication products, and polished cross-platform mobile experiences — and I also work as a Frontend &amp; UI developer for web.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="flex flex-wrap gap-2 mb-7">
                {["Flutter", "Dart", "Android", "iOS", "Firebase", "BLoC", "REST APIs", "CI/CD"].map((t) => (
                  <span key={t}
                    className="text-xs px-2.5 py-1 rounded-lg border font-medium"
                    style={{ background: "rgba(79,140,255,0.07)", borderColor: "rgba(79,140,255,0.2)", color: "#4F8CFF" }}>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="flex flex-wrap gap-3 mb-8">
                <button
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                  style={{ background: "linear-gradient(135deg, #4F8CFF 0%, #6366f1 100%)" }}
                >
                  View Featured Projects <ExternalLink size={13} />
                </button>
                <a
                  href={personalInfo.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 hover:-translate-y-0.5"
                  style={{ borderColor: "#262A33", color: "#A3A3A3" }}
                >
                  <Download size={13} /> Download CV
                </a>
                <button
                  onClick={() => scrollTo("contact")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 hover:text-white hover:-translate-y-0.5"
                  style={{ borderColor: "#262A33", color: "#A3A3A3" }}
                >
                  <Mail size={13} /> Contact Me
                </button>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="flex items-center gap-5">
                {[
                  { icon: <Github size={17} />, href: personalInfo.github, label: "GitHub" },
                  { icon: <Linkedin size={17} />, href: personalInfo.linkedin, label: "LinkedIn" },
                  { icon: <Mail size={17} />, href: `mailto:${personalInfo.email}`, label: "Email" },
                ].map(({ icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="transition-colors duration-200 hover:text-white" style={{ color: "#A3A3A3" }}>
                    {icon}
                  </a>
                ))}
                <span className="w-px h-4" style={{ background: "#262A33" }} />
                <span className="flex items-center gap-1.5 text-xs" style={{ color: "#737373" }}>
                  <MapPin size={11} /> {personalInfo.location}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right – profile card */}
          <Reveal delay={100} className="flex justify-center lg:justify-end">
            <div className="relative w-72 h-80 md:w-80 md:h-88">
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ background: "linear-gradient(135deg, rgba(79,140,255,0.25) 0%, rgba(139,92,246,0.2) 100%)", filter: "blur(28px)", transform: "scale(1.06)" }}
              />
              <GlassCard className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden p-8">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black mb-5"
                  style={{ fontFamily: "'Manrope', sans-serif", background: "linear-gradient(135deg, #4F8CFF, #8B5CF6)" }}
                >
                  EB
                </div>
                <div className="text-base font-bold text-white mb-1" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  Ebrahim El-Bitawy
                </div>
                <div className="text-xs mb-1" style={{ color: "#4F8CFF" }}>Senior Flutter Developer</div>
                <div className="text-xs mb-5" style={{ color: "#737373" }}>Frontend &amp; UI Developer</div>
                <div className="flex gap-2 flex-wrap justify-center">
                  {["Flutter", "Android", "iOS", "Web"].map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full border"
                      style={{ background: "rgba(79,140,255,0.08)", borderColor: "rgba(79,140,255,0.25)", color: "#4F8CFF" }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 pt-5 border-t w-full flex justify-between" style={{ borderColor: "#262A33" }}>
                  {achievements.slice(0, 2).map((a) => (
                    <div key={a.label} className="text-center">
                      <div className="font-black text-lg text-white" style={{ fontFamily: "'Manrope', sans-serif" }}>{a.number}</div>
                      <div className="text-xs" style={{ color: "#737373" }}>{a.label}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </Reveal>
        </div>

        {/* Hero stats strip */}
        <div className="absolute bottom-8 left-6 right-6 md:left-10 md:right-10 hidden lg:flex items-center gap-8 max-w-7xl">
          {achievements.map((a) => (
            <div key={a.label} className="flex items-center gap-3">
              <span className="font-black text-xl text-white" style={{ fontFamily: "'Manrope', sans-serif" }}>{a.number}</span>
              <div>
                <div className="text-xs font-medium text-white leading-tight">{a.label}</div>
                <div className="text-xs" style={{ color: "#737373" }}>{a.sub}</div>
              </div>
              <span className="w-px h-6 ml-5" style={{ background: "#262A33" }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Tech Stack strip ── */}
      <section className="py-16 px-6 md:px-10 border-t" style={{ borderColor: "#262A33" }}>
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-8">
            <p className="text-xs font-medium tracking-widest uppercase" style={{ color: "#737373" }}>
              Technologies I work with daily
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex flex-wrap gap-2.5 justify-center">
              {techStack.map((tech) => (
                <div key={tech.name}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                  style={{ background: "rgba(20,23,28,0.8)", borderColor: "#262A33", color: "#A3A3A3" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: tech.color }} />
                  {tech.name}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-20 px-6 md:px-10 border-t max-w-7xl mx-auto" style={{ borderColor: "#262A33" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <Reveal>
            <SectionLabel>About Me</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Manrope', sans-serif", letterSpacing: "-0.02em" }}>
              Mobile engineering focused on performance, scalability, and user experience.
            </h2>
            <div className="space-y-4 text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>
              <p>
                I am a Flutter and Mobile Engineer with more than five years of experience developing cross-platform applications for startups, established companies, and enterprise businesses. I have worked on ERP systems, food delivery platforms, e-commerce applications, waste-management products, education platforms, auctions, live audio applications, and business-management tools.
              </p>
              <p>
                I have strong experience with Dart, Flutter, native Android development, application architecture, REST APIs, databases, Firebase, real-time communication, responsive design, state management, application publishing, and continuous delivery. I also work as a Frontend &amp; UI Developer — most recently building the Discover Makkah web platform.
              </p>
              <p>
                I enjoy transforming business requirements into reliable mobile products with clean architecture, maintainable code, responsive user interfaces, and smooth performance.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            {/* Timeline */}
            <div className="space-y-0">
              {[
                { year: "2021", text: "Started professional mobile application development." },
                { year: "2022", text: "Developed large-scale Flutter applications for Android and iOS." },
                { year: "2023", text: "Built and maintained production apps, published on Google Play and the App Store." },
                { year: "2024", text: "Working on enterprise ERP systems, OpenAPI integration, automation, and CI/CD at Hadaf Solution." },
                { year: "Now", text: "Senior Flutter Developer & Frontend/UI Developer with 5+ years of experience.", accent: true },
              ].map((item, i) => (
                <div key={item.year} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background: item.accent ? "linear-gradient(135deg, #4F8CFF, #8B5CF6)" : "rgba(79,140,255,0.1)",
                        color: item.accent ? "#fff" : "#4F8CFF",
                      }}
                    >
                      {item.year === "Now" ? "✦" : i + 1}
                    </div>
                    {i < 4 && <div className="w-px flex-1 my-1" style={{ background: "#262A33" }} />}
                  </div>
                  <div className="pb-6">
                    <div className="text-xs font-semibold mb-1" style={{ color: item.accent ? "#4F8CFF" : "#737373" }}>{item.year}</div>
                    <p className="text-sm leading-relaxed" style={{ color: item.accent ? "#fff" : "#A3A3A3" }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Experience ── */}
      <section id="experience" className="py-20 px-6 md:px-10 border-t max-w-7xl mx-auto" style={{ borderColor: "#262A33" }}>
        <Reveal className="mb-12">
          <SectionLabel>Experience</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight" style={{ fontFamily: "'Manrope', sans-serif", letterSpacing: "-0.02em" }}>
            Professional experience building production mobile applications.
          </h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-0 md:left-5 top-0 bottom-0 w-px hidden md:block" style={{ background: "#262A33" }} />
          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 80}>
                <div className="md:pl-14 relative">
                  <div className="hidden md:flex absolute left-3 top-6 w-4 h-4 rounded-full border-2 items-center justify-center -translate-x-1/2"
                    style={{ background: "#0B0D10", borderColor: "#4F8CFF" }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4F8CFF" }} />
                  </div>
                  <GlassCard className="p-6 md:p-7 transition-all duration-300 hover:-translate-y-0.5" style={{ borderColor: "#262A33" }}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-base font-bold text-white mb-0.5" style={{ fontFamily: "'Manrope', sans-serif" }}>{exp.role}</h3>
                        <div className="text-sm font-medium" style={{ color: "#4F8CFF" }}>{exp.company}</div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-xs justify-end mb-1" style={{ color: "#737373" }}>
                          <Calendar size={10} />{exp.duration}
                        </div>
                        <div className="flex items-center gap-1 text-xs justify-end" style={{ color: "#737373" }}>
                          <MapPin size={10} />{exp.location}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed mb-4" style={{ color: "#737373" }}>{exp.description}</p>
                    <ul className="space-y-1.5 mb-4">
                      {exp.achievements.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-xs leading-relaxed" style={{ color: "#A3A3A3" }}>
                          <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: "#4F8CFF" }} />
                          {a}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                    </div>
                  </GlassCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="py-20 px-6 md:px-10 border-t max-w-7xl mx-auto" style={{ borderColor: "#262A33" }}>
        <Reveal className="mb-12">
          <SectionLabel>Selected Work</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight" style={{ fontFamily: "'Manrope', sans-serif", letterSpacing: "-0.02em" }}>
            Production applications used across different industries.
          </h2>
        </Reveal>

        {/* Featured projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <GlassCard className="p-6 h-full flex flex-col group hover:border-white/10 transition-all duration-300 hover:-translate-y-1">
                {/* Category badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs px-2 py-1 rounded-lg" style={{ background: `${p.color}15`, color: p.color }}>
                    {p.category}
                  </span>
                  {p.type === "web" && <Globe size={14} style={{ color: p.color }} />}
                  {p.type === "mobile" && <Smartphone size={14} style={{ color: p.color }} />}
                </div>

                <div className="w-6 h-1 rounded-full mb-4" style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />

                <h3 className="text-base font-bold text-white mb-2" style={{ fontFamily: "'Manrope', sans-serif" }}>{p.name}</h3>
                <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: "#A3A3A3" }}>{p.desc}</p>

                <div className="text-xs font-medium mb-3" style={{ color: "#737373" }}>Role: {p.role}</div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>

                <div className="flex gap-2 mt-auto">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border transition-colors hover:text-white"
                      style={{ background: "rgba(255,255,255,0.03)", borderColor: "#262A33", color: "#A3A3A3" }}
                    >
                      <Globe size={11} /> Visit Website
                    </a>
                  )}
                  {p.playStoreUrl && (
                    <a
                      href={p.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border transition-colors hover:text-white"
                      style={{ background: "rgba(255,255,255,0.03)", borderColor: "#262A33", color: "#A3A3A3" }}
                    >
                      <Smartphone size={11} /> Play Store
                    </a>
                  )}
                  {p.appStoreUrl && (
                    <a
                      href={p.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border transition-colors hover:text-white"
                      style={{ background: "rgba(255,255,255,0.03)", borderColor: "#262A33", color: "#A3A3A3" }}
                    >
                      <ExternalLink size={11} /> App Store
                    </a>
                  )}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        {/* Other projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleOthers.map((p, i) => (
            <Reveal key={p.name} delay={i * 60}>
              <GlassCard className="p-5 h-full flex flex-col group hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs" style={{ color: p.color }}>{p.category}</span>
                  {p.type === "web" ? <Globe size={12} style={{ color: "#737373" }} /> : <Smartphone size={12} style={{ color: "#737373" }} />}
                </div>
                <h3 className="text-sm font-bold text-white mb-1.5" style={{ fontFamily: "'Manrope', sans-serif" }}>{p.name}</h3>
                <p className="text-xs leading-relaxed mb-3 flex-1" style={{ color: "#737373" }}>{p.desc}</p>
                <div className="flex flex-wrap gap-1 mt-auto">
                  {p.tags.slice(0, 4).map((t) => <Tag key={t}>{t}</Tag>)}
                  {p.tags.length > 4 && <Tag>+{p.tags.length - 4}</Tag>}
                </div>
                {(p.liveUrl || p.playStoreUrl || p.appStoreUrl) && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-xs transition-colors hover:text-white" style={{ color: p.color }}>
                        Website
                      </a>
                    )}
                    {p.playStoreUrl && (
                      <a href={p.playStoreUrl} target="_blank" rel="noopener noreferrer" className="text-xs transition-colors hover:text-white" style={{ color: p.color }}>
                        Play Store
                      </a>
                    )}
                    {p.appStoreUrl && (
                      <a href={p.appStoreUrl} target="_blank" rel="noopener noreferrer" className="text-xs transition-colors hover:text-white" style={{ color: p.color }}>
                        App Store
                      </a>
                    )}
                  </div>
                )}
              </GlassCard>
            </Reveal>
          ))}
        </div>

        {otherProjects.length > 6 && (
          <Reveal className="text-center mt-8">
            <button
              onClick={() => setShowAllProjects(!showAllProjects)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm border transition-all duration-200 hover:text-white"
              style={{ borderColor: "#262A33", color: "#A3A3A3" }}
            >
              {showAllProjects ? "Show Less" : `Show All ${otherProjects.length} Projects`}
            </button>
          </Reveal>
        )}
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="py-20 px-6 md:px-10 border-t max-w-7xl mx-auto" style={{ borderColor: "#262A33" }}>
        <Reveal className="mb-12">
          <SectionLabel>Technical Expertise</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight" style={{ fontFamily: "'Manrope', sans-serif", letterSpacing: "-0.02em" }}>
            Technologies used to build reliable mobile products.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(skills).map(([cat, items], i) => (
            <Reveal key={cat} delay={i * 50}>
              <GlassCard className="p-5 h-full">
                <div className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#4F8CFF" }}>{cat}</div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <span key={item}
                      className="text-xs px-2 py-1 rounded-lg border transition-colors cursor-default hover:text-white"
                      style={{ background: "rgba(255,255,255,0.02)", borderColor: "#262A33", color: "#A3A3A3" }}>
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Achievements ── */}
      <section className="py-16 px-6 md:px-10 border-t max-w-7xl mx-auto" style={{ borderColor: "#262A33" }}>
        <Reveal className="text-center mb-10">
          <SectionLabel>Impact</SectionLabel>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Manrope', sans-serif", letterSpacing: "-0.02em" }}>By the Numbers</h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={i * 80}>
              <GlassCard className="p-6 text-center transition-transform duration-300 hover:-translate-y-1">
                <div
                  className="text-4xl md:text-5xl font-black mb-1"
                  style={{ fontFamily: "'Manrope', sans-serif", background: "linear-gradient(135deg, #4F8CFF, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                >
                  {a.number}
                </div>
                <div className="font-semibold text-white text-sm mb-0.5">{a.label}</div>
                <div className="text-xs" style={{ color: "#737373" }}>{a.sub}</div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-20 px-6 md:px-10 border-t max-w-7xl mx-auto" style={{ borderColor: "#262A33" }}>
        <Reveal>
          <div
            className="relative rounded-2xl overflow-hidden p-10 md:p-16"
            style={{ background: "linear-gradient(135deg, rgba(79,140,255,0.08) 0%, rgba(139,92,246,0.06) 100%)", border: "1px solid rgba(79,140,255,0.18)" }}
          >
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(60% 50% at 50% 0%, rgba(79,140,255,0.12) 0%, transparent 100%)" }} />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div>
                <SectionLabel>Contact</SectionLabel>
                <h2
                  className="text-3xl md:text-4xl font-bold mb-4 leading-tight"
                  style={{ fontFamily: "'Manrope', sans-serif", letterSpacing: "-0.02em" }}
                >
                  Let's build your next mobile product.
                </h2>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#A3A3A3" }}>
                  I am open to senior Flutter development, mobile development, remote, contract, and enterprise product opportunities. Contact me to discuss mobile applications, ERP systems, cross-platform development, or production application delivery.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    { icon: <Mail size={14} />, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
                    { icon: <Linkedin size={14} />, label: "linkedin.com/in/ebrahim-el-bitawy", href: personalInfo.linkedin },
                    { icon: <Github size={14} />, label: "github.com/ebrahim2222", href: personalInfo.github },
                    { icon: <Smartphone size={14} />, label: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                    { icon: <MapPin size={14} />, label: personalInfo.location, href: null },
                  ].map(({ icon, label, href }) => (
                    <div key={label} className="flex items-center gap-2 text-sm" style={{ color: "#A3A3A3" }}>
                      <span style={{ color: "#4F8CFF" }}>{icon}</span>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{label}</a>
                      ) : (
                        <span>{label}</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #4F8CFF 0%, #6366f1 100%)" }}>
                    <Mail size={13} /> Send Email
                  </a>
                  <a href={personalInfo.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 hover:text-white"
                    style={{ borderColor: "#262A33", color: "#A3A3A3" }}>
                    <Download size={13} /> Download CV
                  </a>
                </div>
              </div>

              {/* Contact form */}
              <form className="space-y-3" onSubmit={handleContactSubmit}>
                {[
                  { label: "Name", placeholder: "Your name", type: "text", key: "name", required: true },
                  { label: "Email", placeholder: "your@email.com", type: "email", key: "email", required: true },
                  { label: "Company", placeholder: "Company (optional)", type: "text", key: "company", required: false },
                  { label: "Subject", placeholder: "What's this about?", type: "text", key: "subject", required: false },
                ].map(({ label, placeholder, type, key, required }) => (
                  <div key={label}>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "#737373" }}>{label}</label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      value={contactForm[key as keyof typeof contactForm]}
                      onChange={(event) => setContactForm((current) => ({ ...current, [key]: event.target.value }))}
                      required={required}
                      className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors"
                      style={{ background: "rgba(255,255,255,0.03)", borderColor: "#262A33", color: "#fff" }}
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "#737373" }}>Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your project..."
                    value={contactForm.message}
                    onChange={(event) => setContactForm((current) => ({ ...current, message: event.target.value }))}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors resize-none"
                    style={{ background: "rgba(255,255,255,0.03)", borderColor: "#262A33", color: "#fff" }}
                  />
                </div>
                <button
                  className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #4F8CFF 0%, #6366f1 100%)" }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t px-6 md:px-10 py-10 max-w-7xl mx-auto" style={{ borderColor: "#262A33" }}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-bold text-white mb-1" style={{ fontFamily: "'Manrope', sans-serif" }}>Ebrahim El-Bitawy</div>
            <div className="text-xs" style={{ color: "#737373" }}>Senior Flutter Developer · Frontend &amp; UI Developer</div>
          </div>
          <div className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <button key={link} onClick={() => scrollTo(link)} className="text-xs transition-colors hover:text-white" style={{ color: "#737373" }}>
                {link}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {[
              { icon: <Github size={15} />, href: personalInfo.github },
              { icon: <Linkedin size={15} />, href: personalInfo.linkedin },
              { icon: <Mail size={15} />, href: `mailto:${personalInfo.email}` },
            ].map(({ icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white" style={{ color: "#737373" }}>
                {icon}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-6 border-t text-xs" style={{ borderColor: "#262A33", color: "#737373" }}>
          © Ebrahim El-Bitawy. Designed and developed with attention to performance, accessibility, and user experience.
        </div>
      </footer>
    </div>
  );
}
