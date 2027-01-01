import type { PortfolioConfig } from "@/types/portfolio";

export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  version: 4,
  updatedAt: "2027-01-01T00:00:00.000Z",
  site: {
    pageTitle: "Suhail Khan — AI Engineer & Systems Builder",
    brandName: "SUHAIL.AI",
    brandTag: "AI ENGINEER · SYSTEMS",
    navItems: [
      { id: "nav-exp", label: "Getroombookings", href: "#experience" },
      { id: "nav-systems", label: "Systems", href: "#projects" },
      { id: "nav-skills", label: "Capabilities", href: "#skills" },
      { id: "nav-contact", label: "Contact", href: "#contact" },
    ],
    sectionOrder: ["experience", "projects", "skills", "contact"],
    footerText: "Suhail Khan · AI Engineer & Systems Builder",
    copyrightYear: "2027",
  },
  hero: {
    availabilityText: "Available for AI Engineer & Systems Roles",
    eyebrowCommand: "suhail.systems // autonomous · vision · full-stack",
    headlinePrefix: "Engineering",
    headlineAccent: "Autonomous Systems,",
    headlineSuffix: "AI Pipelines & Modern Software",
    roleLine: "AI Engineer & Systems Builder",
    summary:
      "I architect end-to-end intelligent systems—bridging autonomous web scrapers, phone-controlled remote triggers, Claude operational pipelines, real-time YOLOv3 computer vision, Power BI warehouses, and Spring Boot architectures.",
    portraitUrl: "assets/Image/Personal_Photo.jpg",
    showPortrait: true,
    resumeUrl: "Suhail_Khan_Data_Analyst_Resume.pdf",
    resumeLabel: "Resume",
    primaryCtaLabel: "Explore Systems",
    primaryCtaHref: "#projects",
    stats: [
      {
        id: "stat-ota",
        value: "24/7",
        label: "OTA Scrapers",
        detail: "Google Maps & Agoda",
      },
      {
        id: "stat-remote",
        value: "Mobile",
        label: "Remote Automation",
        detail: "Phone-controlled jobs",
      },
      {
        id: "stat-cv",
        value: "YOLOv3",
        label: "Live Vision Engine",
        detail: "OpenCV + Spring Boot",
      },
      {
        id: "stat-bi",
        value: "5-Page",
        label: "Banking BI Suite",
        detail: "MySQL + Power BI",
      },
    ],
  },
  sections: {
    experience: {
      visible: true,
      eyebrow: "01 // PRODUCTION EXPERIENCE",
      heading: "Getroombookings &",
      highlight: "Autonomous Ops",
      subtitle:
        "Built live OTA extraction pipelines, mobile remote-control execution, Claude LinkedIn automation, and competitive pricing intelligence inside a startup.",
    },
    projects: {
      visible: true,
      eyebrow: "02 // INTERACTIVE SYSTEMS",
      heading: "Core Engineering &",
      highlight: "AI Architecture",
      subtitle:
        "Production-grade computer vision, full-stack transactional backends, and relational BI warehouses engineered end-to-end.",
    },
    skills: {
      visible: true,
      eyebrow: "03 // CAPABILITIES MATRIX",
      heading: "Engineering",
      highlight: "Stack",
      subtitle:
        "Categorized across AI automation, extraction & data modeling, Java/Spring systems, and high-frame-rate React motion.",
    },
    contact: {
      visible: true,
      eyebrow: "04 // INITIATE",
      heading: "Build Something",
      highlight: "Extraordinary",
      subtitle:
        "Available for AI Engineer, Automation Architect, Data Systems, and Full-Stack roles.",
    },
  },
  experience: [
    {
      id: "exp-getroombookings",
      role: "Data Analyst & Automation Intern",
      organization: "Getroombookings",
      badge: "Startup · Live Production",
      period: "2026 — Present",
      location: "Remote / India",
      summary:
        "Engineered autonomous hotel OTA intelligence pipelines, phone-controlled remote scraper execution, and Claude-powered LinkedIn growth automation.",
      architectureFlow: [
        "Google Maps & Agoda Scrapers",
        "Phone Remote Trigger",
        "OTA Intelligence Store",
        "Claude Ops & Dashboards",
      ],
      pillars: [
        {
          id: "grb-scrapers",
          title: "Google Maps & Agoda Price Scrapers",
          tag: "Autonomous Extraction",
          description:
            "Engineered automated extraction pipelines for real-time hotel pricing and listing intelligence across major Hotel OTAs (Online Travel Agencies).",
          metricBadge: "OTA Parity",
        },
        {
          id: "grb-phone",
          title: "Phone-Controlled Remote Automation",
          tag: "Remote Orchestration",
          description:
            "Built a remote-trigger architecture allowing scraper execution, monitoring, and job control directly from a mobile device.",
          metricBadge: "Mobile Control",
        },
        {
          id: "grb-claude",
          title: "Claude-Powered LinkedIn Automation",
          tag: "AI Operations",
          description:
            "Designed an AI-driven workflow using Claude automation to systematically optimize LinkedIn outreach, positioning, and content operations.",
          metricBadge: "Claude Agent",
        },
        {
          id: "grb-dashboards",
          title: "Interactive OTA Pricing Dashboards",
          tag: "Decision Intelligence",
          description:
            "Built live pricing comparison and operational dashboards to track OTA competitiveness and surface market pricing gaps.",
          metricBadge: "Live BI",
        },
      ],
      highlights: [
        "Automated multi-OTA hotel rate extraction across Google Maps and Agoda listings.",
        "Enabled mobile-first remote execution & monitoring without desktop intervention.",
        "Unified Claude AI outreach operations with competitive OTA pricing dashboards.",
      ],
    },
    {
      id: "exp-oasis",
      role: "Java Developer Intern",
      organization: "Oasis Infobyte",
      badge: "Engineering Internship",
      period: "2025",
      location: "Remote",
      summary:
        "Built modular core Java systems applying object-oriented architecture, state management, and structured debugging.",
      architectureFlow: ["Java Core", "OOP State Machines", "Modular Services"],
      pillars: [],
      highlights: [
        "Engineered ATM interface simulation and interactive console systems in core Java.",
        "Applied clean OOP abstractions, exception handling, and modular control flow.",
      ],
      certificateImageUrl: "assets/Image/infoByte_Certification.jpeg",
      certificateTitle: "Oasis Infobyte Internship Certificate",
    },
    {
      id: "exp-smartinternz",
      role: "Cloud & AI Labs Trainee",
      organization: "SmartInternz",
      badge: "Google Cloud · AI",
      period: "2024",
      location: "Remote",
      summary:
        "Completed applied Google Cloud infrastructure labs and generative AI prototyping with Gemini and Vertex AI.",
      architectureFlow: ["Google Cloud", "Vertex AI", "Gemini API"],
      pillars: [],
      highlights: [
        "Completed Google Cloud deployment labs and foundation service architecture.",
        "Prototyped AI workflows using Gemini and Vertex AI.",
      ],
      certificateImageUrl: "assets/Image/smartinternz_Certification2.jpeg",
      certificateTitle: "SmartInternz Cloud & AI Certificate",
    },
  ],
  projects: [
    {
      id: "sys-traffic-cv",
      title: "AI-Powered Traffic Violation Detection System",
      category: "ai-systems",
      badge: "Computer Vision · Real-Time AI",
      architectureFlow: [
        "CCTV / Video Stream",
        "OpenCV Frame Pipeline",
        "YOLOv3 Inference",
        "Spring Boot API",
        "MySQL Log",
      ],
      techStack: ["Python", "OpenCV", "YOLOv3", "Spring Boot", "MySQL"],
      summary:
        "Real-time detection of helmetless riding, triple riding, and speeding across live CCTV feeds and video streams.",
      problemStatement:
        "Manual traffic CCTV monitoring misses concurrent rider violations and lacks structured incident logging for enforcement teams.",
      architectureNotes: [
        "Ingests live CCTV/video frames via OpenCV with calibrated detection zones.",
        "Runs YOLOv3 inference to classify riders, helmet compliance, triple riding, and overspeeding.",
        "Persists timestamped violation events and evidence frames through a Spring Boot REST backend into MySQL.",
      ],
      impactOutcome:
        "Connects real-time Python CV inference straight to a transactional Java + MySQL enforcement store.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/",
      featured: true,
    },
    {
      id: "sys-medical-center",
      title: "Medical Center Management System",
      category: "ai-systems",
      badge: "Full-Stack Healthcare · Payments",
      architectureFlow: [
        "Clinical Portal",
        "Java 17 · Spring Boot",
        "Hibernate · MySQL",
        "Central & Sub-Store",
        "Razorpay API",
      ],
      techStack: [
        "Java 17",
        "Spring Boot",
        "Hibernate",
        "MySQL",
        "Razorpay",
        "JWT",
      ],
      summary:
        "Full-stack prescription, central/sub-store inventory tracking, billing reports, and Razorpay online payment integration.",
      problemStatement:
        "Multi-unit clinics face disconnected prescription queues, sub-store stockouts, and manual billing reconciliation.",
      architectureNotes: [
        "Built a layered Java 17 + Spring Boot architecture (Controller → Service → Repository) over Hibernate and MySQL.",
        "Tracked central-to-sub-store pharmacy stock movements, prescriptions, and automated billing reports.",
        "Integrated Razorpay online payments with role-based JWT authorization.",
      ],
      impactOutcome:
        "Unifies prescription orchestration, multi-tier pharmacy stock control, and verified online billing.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/Medi-Flow",
      featured: true,
    },
    {
      id: "sys-banking-bi",
      title: "Banking & Financial Analytics Dashboard",
      category: "data-bi",
      badge: "Enterprise BI · 5-Page Report",
      architectureFlow: [
        "6 Raw CSV Sources",
        "Python ETL",
        "MySQL Views",
        "Power BI Star Schema",
        "5-Page Executive Suite",
      ],
      techStack: ["Power BI", "DAX", "MySQL", "SQL Views", "Python"],
      summary:
        "5-page executive dashboard covering Customer Insights, Branch Performance, Loans & Credit Risk, and Transaction Channels.",
      problemStatement:
        "Fragmented customer, loan, card, and branch datasets hide portfolio credit risk and channel liquidity.",
      architectureNotes: [
        "Validated primary/foreign keys across 6 banking datasets in Python (Pandas) prior to MySQL warehouse loading.",
        "Built SQL reporting views using window functions, JOINs, and CASE aggregations.",
        "Designed a 5-page Power BI DAX report spanning Executive, Customers, Branches, Loans/Risk, and Channels.",
      ],
      impactOutcome:
        "Delivers unified executive drill-down into branch deposit rankings, loan risk, and channel performance.",
      imageUrl: "assets/Image/banking-bi-dashboard.png",
      codeUrl: "https://github.com/suhailkhhhan/banking-bi-dashboard",
      featured: true,
    },
    {
      id: "sys-supply-chain",
      title: "Order & Supply Chain Management System",
      category: "ai-systems",
      badge: "Operations · Orchestration",
      architectureFlow: [
        "Supplier Catalog",
        "Order State Engine",
        "Inventory Ledger",
        "Fulfillment Tracking",
      ],
      techStack: ["Java", "Spring Boot", "MySQL", "REST API", "SQL"],
      summary:
        "End-to-end inventory, supplier, and order orchestration built on strict relational integrity.",
      problemStatement:
        "Concurrent order intake and multi-supplier restocking fail without atomic stock reservations and state transitions.",
      architectureNotes: [
        "Modeled suppliers, purchase orders, stock ledgers, and fulfillment state transitions in relational SQL.",
        "Exposed REST endpoints for order orchestration, reorder alerts, and supplier tracking.",
      ],
      impactOutcome:
        "Synchronizes supplier restocking, inventory ledgers, and order fulfillment in one transactional system.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/",
      featured: false,
    },
    {
      id: "sys-hr-attrition",
      title: "Employee Attrition & HR Risk Modeling",
      category: "data-bi",
      badge: "HR Analytics · scikit-learn",
      architectureFlow: [
        "4,410 HR Records",
        "Pandas + MySQL",
        "Logistic Regression",
        "Power BI Report",
      ],
      techStack: ["Python", "scikit-learn", "MySQL", "Power BI", "DAX"],
      summary:
        "Attrition diagnostic & logistic regression risk scoring across 4,410 employee records isolating churn drivers.",
      problemStatement:
        "HR teams need early indicators identifying high-turnover cohorts, departments, and travel burnout.",
      architectureNotes: [
        "Cleaned 4,410 IBM HR records in Python and analyzed segments via MySQL queries.",
        "Trained a scikit-learn logistic regression risk model paired with a Power BI executive view.",
      ],
      impactOutcome:
        "Identified 16.12% attrition peaking at 35.77% (ages 18–25), 31.38% (poor work-life balance), and 24.91% (frequent travel).",
      imageUrl: "assets/Image/hr-attrition-dashboard.jpg",
      codeUrl: "https://github.com/suhailkhhhan/employee-attrition-hr-analytics",
      featured: false,
    },
    {
      id: "sys-customer-behavior",
      title: "Customer Shopping Behavior Pipeline",
      category: "data-bi",
      badge: "Retail · PostgreSQL Cohort BI",
      architectureFlow: [
        "3,900+ Purchases",
        "Feature Engineering",
        "PostgreSQL",
        "Power BI Dashboard",
      ],
      techStack: ["Python", "PostgreSQL", "SQL", "Power BI", "Excel"],
      summary:
        "Cohort, shipping-tier, and subscription revenue breakdown across 3,900+ customer purchase records.",
      problemStatement:
        "Retail merchandising teams need clear attribution of shipping choices, discounts, and subscriptions on AOV.",
      architectureNotes: [
        "Deduplicated 3,900+ purchase logs in Pandas and modeled cohort tables in PostgreSQL.",
        "Delivered interactive Power BI drill-downs for New, Returning, and Loyal buyers.",
      ],
      impactOutcome:
        "Uncovered 12% higher spend per order from Express Shipping buyers and stronger retention among subscribers.",
      imageUrl: "assets/Image/dashboard-placeholder.png",
      codeUrl: "https://github.com/suhailkhhhan/customer_behavior_analysis",
      featured: false,
    },
    {
      id: "sys-ola-rides",
      title: "OLA Ride Operations Dashboard",
      category: "data-bi",
      badge: "Mobility · Cancellation BI",
      architectureFlow: [
        "Booking Logs",
        "MySQL Aggregations",
        "Power BI Multi-View",
      ],
      techStack: ["Python", "NumPy", "MySQL", "Power BI", "Excel"],
      summary:
        "Mobility operations suite tracking ride demand, driver vs. customer cancellation drivers, payment mix, and ratings.",
      problemStatement:
        "Peak-hour ride cancellations reduce fleet utilization without clear root-cause segmentation.",
      architectureNotes: [
        "Cleaned booking records in Python & Excel and built MySQL aggregation queries.",
        "Delivered Overview, Revenue, Cancellation, and Ratings report views in Power BI.",
      ],
      impactOutcome:
        "Separated driver-side vs. customer-side cancellation bottlenecks and payment channel revenue shares.",
      imageUrl: "assets/Image/dashboard-placeholder2.png",
      codeUrl: "https://github.com/suhailkhhhan/ola-ride-analytics-dashboard",
      featured: false,
    },
  ],
  skillGroups: [
    {
      id: "sg-ai",
      title: "AI & Automation",
      caption: "Agents · Computer Vision",
      items: [
        "Claude Automation",
        "YOLOv3",
        "OpenCV",
        "Gemini / Vertex AI",
        "scikit-learn",
        "Autonomous Pipelines",
      ],
    },
    {
      id: "sg-data",
      title: "Data & Scraping",
      caption: "Extraction · Warehouses · BI",
      items: [
        "Python (Pandas / NumPy)",
        "Google Maps & Agoda Scrapers",
        "OTA Pricing Intelligence",
        "SQL / Window Functions",
        "MySQL & PostgreSQL",
        "Power BI & DAX",
      ],
    },
    {
      id: "sg-backend",
      title: "Backend & Systems",
      caption: "APIs · Remote Orchestration",
      items: [
        "Java 17",
        "Spring Boot",
        "Hibernate / JPA",
        "REST APIs & JWT",
        "Razorpay Integration",
        "Phone Remote Triggers",
      ],
    },
    {
      id: "sg-frontend",
      title: "Frontend & Motion",
      caption: "Shaders · 60fps UI",
      items: [
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "WebGL Shaders",
        "React Bits",
      ],
    },
  ],
  contact: {
    heading: "Deploy your next system with me",
    subtitle:
      "Open to AI Engineer, Automation Architect, Data Systems, and Full-Stack opportunities.",
    formEndpoint: "https://formsubmit.co/suhailkhan6669@gmail.com",
    email: "suhailkhan6669@gmail.com",
    location: "Ghaziabad, India · Remote Worldwide",
    availabilityNote: "AI Engineer & Systems Builder",
    githubUrl: "https://github.com/suhailkhhhan",
    linkedinUrl: "https://www.linkedin.com/in/suhailkhan-india/",
    submitButtonLabel: "Send Message",
  },
  theme: {
    presetName: "Higgsfield Cinema",
    mode: "dark",
    bgPage: "#050506",
    bgSurface: "#0B0B0E",
    bgElevated: "#121217",
    textPrimary: "#F7F7F8",
    textSecondary: "#90909A",
    accent: "#D2FF28",
    accentSecondary: "#6EE7B7",
    borderOpacity: 0.1,
    cardRadius: 16,
    glassBlur: 18,
    fontDisplay: "Space Grotesk",
    fontBody: "Inter",
    fontMono: "JetBrains Mono",
    fontScale: 1,
    backgroundMode: "beams",
    backgroundGradient:
      "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(210, 255, 40, 0.12), transparent 70%), linear-gradient(180deg, #050506 0%, #0B0B0E 100%)",
    backgroundImageUrl: "",
    backgroundImageOpacity: 0.25,
    backgroundImageBlur: 4,
    grainEnabled: true,
    gridCellSize: 48,
    animations: {
      heroBeams: true,
      laserFlow: true,
      scrollVelocity: true,
      tiltedCards: true,
      blurText: true,
      decryptedText: true,
      shinyText: true,
      spotlightCards: true,
      magnetButtons: true,
      springSpeed: "balanced",
    },
  },
};
