import type { PortfolioConfig } from "@/types/portfolio";

export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  version: 3,
  updatedAt: "2027-01-01T00:00:00.000Z",
  site: {
    pageTitle: "Suhail Khan — AI Engineer & Systems Builder",
    brandName: "Suhail Khan",
    brandTag: "AI ENGINEER · SYSTEMS",
    navItems: [
      { id: "nav-exp", label: "Experience", href: "#experience" },
      { id: "nav-systems", label: "Systems", href: "#projects" },
      { id: "nav-skills", label: "Capabilities", href: "#skills" },
      { id: "nav-contact", label: "Connect", href: "#contact" },
    ],
    sectionOrder: ["experience", "projects", "skills", "contact"],
    footerText: "Suhail Khan · Engineered with precision",
    copyrightYear: "2027",
  },
  hero: {
    availabilityText: "Available for AI Engineer & Systems Roles",
    eyebrowCommand: "suhail.systems // ai · automation · full-stack",
    headlinePrefix: "Engineering",
    headlineAccent: "Autonomous Systems,",
    headlineSuffix: "AI Pipelines & Modern Software",
    roleLine: "AI Engineer & Systems Builder",
    summary:
      "I architect end-to-end intelligent systems—bridging autonomous web scrapers, Claude-powered operational workflows, real-time computer vision, executive BI dashboards, and production Spring Boot backends.",
    portraitUrl: "assets/Image/Personal_Photo.jpg",
    showPortrait: true,
    resumeUrl: "Suhail_Khan_Data_Analyst_Resume.pdf",
    resumeLabel: "Resume",
    primaryCtaLabel: "View Systems",
    primaryCtaHref: "#projects",
    stats: [
      {
        id: "stat-ota",
        value: "24/7",
        label: "OTA Extraction Pipelines",
        detail: "Google Maps & Agoda scrapers",
      },
      {
        id: "stat-remote",
        value: "Mobile",
        label: "Remote Trigger Control",
        detail: "Phone-orchestrated job runs",
      },
      {
        id: "stat-cv",
        value: "Real-Time",
        label: "YOLOv3 + OpenCV",
        detail: "CCTV violation inference",
      },
      {
        id: "stat-bi",
        value: "5-Page",
        label: "Banking BI Warehouse",
        detail: "MySQL + Power BI DAX",
      },
    ],
  },
  sections: {
    experience: {
      visible: true,
      eyebrow: "01 · PRODUCTION EXPERIENCE",
      heading: "Getroombookings &",
      highlight: "Autonomous Ops",
      subtitle:
        "Shipping autonomous extraction pipelines, phone-controlled remote job triggers, and Claude-powered growth workflows in a live hospitality startup.",
    },
    projects: {
      visible: true,
      eyebrow: "02 · SYSTEM ARCHITECTURE",
      heading: "Core Engineering &",
      highlight: "AI Systems",
      subtitle:
        "Production-oriented software, real-time computer vision, and multi-table BI warehouses engineered end-to-end.",
    },
    skills: {
      visible: true,
      eyebrow: "03 · CAPABILITIES MATRIX",
      heading: "Technical",
      highlight: "Stack",
      subtitle:
        "Organized by engineering layer—from AI automation and scraping infrastructure to Spring Boot backends and fluid React interfaces.",
    },
    contact: {
      visible: true,
      eyebrow: "04 · TERMINAL & CONTACT",
      heading: "Let's Build",
      highlight: "Together",
      subtitle:
        "Open to AI Engineer, Automation Systems, Data Engineering, and Full-Stack roles.",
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
        "Architected autonomous hotel OTA intelligence pipelines, mobile remote-control execution, and AI-assisted LinkedIn operations.",
      architectureFlow: [
        "Google Maps & Agoda Scrapers",
        "Phone Remote Trigger",
        "Normalized OTA Store",
        "Pricing & Gap Dashboards",
      ],
      pillars: [
        {
          id: "grb-scrapers",
          title: "Google Maps & Agoda Price Scrapers",
          tag: "Autonomous Extraction",
          description:
            "Engineered automated extraction pipelines for real-time hotel pricing, availability, and listing intelligence across major Hotel OTAs.",
          metricBadge: "Real-Time OTA",
        },
        {
          id: "grb-phone",
          title: "Phone-Controlled Remote Automation",
          tag: "Remote Orchestration",
          description:
            "Built a remote-trigger architecture allowing scraper execution, live status monitoring, and job control directly from a mobile device.",
          metricBadge: "Mobile Trigger",
        },
        {
          id: "grb-claude",
          title: "Claude-Powered LinkedIn Automation",
          tag: "AI Agent Workflow",
          description:
            "Designed an AI-driven workflow using Claude automation to systematically optimize LinkedIn outreach, positioning, and content operations.",
          metricBadge: "Claude Ops",
        },
        {
          id: "grb-dashboards",
          title: "Interactive OTA Pricing Dashboards",
          tag: "Competitive BI",
          description:
            "Built live pricing comparison and operational dashboards to track OTA competitiveness, rate parity gaps, and market opportunities.",
          metricBadge: "Live Parity",
        },
      ],
      highlights: [
        "Automated multi-OTA hotel rate extraction across Google Maps and Agoda listings.",
        "Enabled mobile-first remote execution & monitoring without desktop intervention.",
        "Combined Claude AI workflows with operational dashboards for rapid commercial decisions.",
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
        "MySQL Violation Log",
      ],
      techStack: ["Python", "OpenCV", "YOLOv3", "Spring Boot", "MySQL"],
      summary:
        "Real-time computer vision pipeline detecting helmetless riding, triple riding, and overspeeding across live CCTV feeds and recorded video streams.",
      problemStatement:
        "Manual traffic CCTV monitoring misses concurrent rider violations and lacks structured incident logging for enforcement teams.",
      architectureNotes: [
        "Ingests live RTSP/video frames via OpenCV with calibrated region-of-interest zones.",
        "Runs YOLOv3 object detection to classify riders, helmets, passenger counts, and speed thresholds.",
        "Persists timestamped violation events and evidence frames through a Spring Boot REST service into MySQL.",
      ],
      impactOutcome:
        "Automated multi-class traffic violation capture end-to-end—connecting real-time Python CV inference directly to an enterprise Java/MySQL backend.",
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
        "Role-Based Portal",
        "Java 17 · Spring Boot",
        "Hibernate · MySQL",
        "Central & Sub-Store",
        "Razorpay Checkout",
      ],
      techStack: ["Java 17", "Spring Boot", "Hibernate", "MySQL", "Razorpay", "JWT"],
      summary:
        "Full-stack clinical operations platform unifying prescriptions, central/sub-store pharmacy inventory tracking, billing reports, and Razorpay online payments.",
      problemStatement:
        "Multi-department clinics struggle with disconnected prescription queues, sub-store stockouts, and manual billing reconciliation.",
      architectureNotes: [
        "Built a layered Java 17 + Spring Boot architecture (Controller → Service → Repository) backed by Hibernate and MySQL.",
        "Implemented central-to-sub-store medical inventory transfers, automated stock alerts, and structured prescription workflows.",
        "Integrated Razorpay payment verification alongside role-based access control and downloadable billing reports.",
      ],
      impactOutcome:
        "Eliminates inventory blind spots between central pharmacies and sub-stores while automating patient billing and online payment reconciliation.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/Medi-Flow",
      featured: true,
    },
    {
      id: "sys-banking-bi",
      title: "Banking & Financial Analytics Dashboard",
      category: "data-bi",
      badge: "Enterprise BI · 6-Table Warehouse",
      architectureFlow: [
        "6 Raw Banking CSVs",
        "Python ETL Cleaning",
        "Normalized MySQL Views",
        "Power BI Star Schema",
        "5-Page Executive Report",
      ],
      techStack: ["Power BI", "DAX", "MySQL", "SQL Views", "Python"],
      summary:
        "5-page executive BI system covering Customer Insights, Branch Performance, Loans & Credit Risk, and Transaction Channels from a normalized 6-table MySQL model.",
      problemStatement:
        "Fragmented customer, loan, card, and branch tables prevent leadership from evaluating credit utilization and branch liquidity in one place.",
      architectureNotes: [
        "Cleaned and key-validated six relational banking datasets in Python (Pandas) prior to MySQL ingestion.",
        "Authored reusable SQL views using JOINs, CASE logic, and window functions across Customers, Accounts, Loans, Cards, Transactions, and Branches.",
        "Designed a 5-page Power BI DAX report: Executive Overview, Customer Insights, Branch Performance, Loans & Credit Risk, and Channels.",
      ],
      impactOutcome:
        "Delivers unified executive visibility into branch deposit rankings, loan portfolio health, credit risk exposure, and channel mix.",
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
        "End-to-end inventory, supplier coordination, and order fulfillment orchestration engine built on transactional relational integrity.",
      problemStatement:
        "Concurrent order intake and multi-supplier restocking require strict transactional boundaries to avoid overselling or fulfillment delays.",
      architectureNotes: [
        "Modeled suppliers, purchase orders, warehouse stock levels, and fulfillment states in relational SQL.",
        "Exposed REST APIs for order lifecycle transitions, low-stock triggers, and supplier lead-time reporting.",
      ],
      impactOutcome:
        "Provides reliable order-to-stock synchronization and operational visibility from supplier dispatch to customer delivery.",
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
        "Power BI Risk Report",
      ],
      techStack: ["Python", "scikit-learn", "MySQL", "Power BI", "DAX"],
      summary:
        "End-to-end attrition diagnostic and risk scoring across 4,410 employee records isolating demographic, satisfaction, and travel churn drivers.",
      problemStatement:
        "HR teams lack early visibility into which departments, tenure bands, and workload patterns drive voluntary turnover.",
      architectureNotes: [
        "Cleaned 4,410 IBM HR records in Python and queried attrition segments in MySQL.",
        "Trained a logistic regression risk baseline in scikit-learn paired with an interactive Power BI dashboard.",
      ],
      impactOutcome:
        "Pinpointed 16.12% baseline attrition peaking at 35.77% (ages 18–25), 31.38% (poor work-life balance), and 24.91% (frequent travel).",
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
        "PostgreSQL Queries",
        "Power BI Dashboard",
      ],
      techStack: ["Python", "PostgreSQL", "SQL", "Power BI", "Excel"],
      summary:
        "Cohort, shipping-tier, and subscription revenue breakdown across 3,900+ purchase records using PostgreSQL and Power BI.",
      problemStatement:
        "E-commerce merchandising teams need clear attribution of how shipping tiers, discounts, and subscriptions drive average order value.",
      architectureNotes: [
        "Deduplicated and transformed 3,900+ purchase transactions into cohort tables inside PostgreSQL.",
        "Built drill-down Power BI views comparing New, Returning, and Loyal customer segments.",
      ],
      impactOutcome:
        "Demonstrated that Express Shipping buyers spent 12% more per order while subscription holders drove significantly higher repeat revenue.",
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
        "Ride Booking Logs",
        "MySQL Aggregations",
        "Power BI Multi-View",
      ],
      techStack: ["Python", "NumPy", "MySQL", "Power BI", "Excel"],
      summary:
        "Operational mobility dashboard tracking ride demand, driver vs. customer cancellation drivers, payment method mix, and rating trends.",
      problemStatement:
        "High peak-hour ride cancellations erode fleet utilization without clear root-cause segmentation.",
      architectureNotes: [
        "Preprocessed raw booking logs in Python & Excel and modeled SQL KPI aggregations in MySQL.",
        "Built Overview, Revenue, Cancellation, and Ratings report pages in Power BI.",
      ],
      impactOutcome:
        "Isolated peak cancellation windows and benchmarked revenue distribution across payment channels and vehicle classes.",
      imageUrl: "assets/Image/dashboard-placeholder2.png",
      codeUrl: "https://github.com/suhailkhhhan/ola-ride-analytics-dashboard",
      featured: false,
    },
  ],
  skillGroups: [
    {
      id: "sg-ai",
      title: "AI & Automation",
      caption: "Autonomous agents & vision",
      items: [
        "Claude Automation",
        "YOLOv3",
        "OpenCV",
        "Gemini / Vertex AI",
        "scikit-learn",
        "Prompt Pipelines",
      ],
    },
    {
      id: "sg-data",
      title: "Data & Scraping",
      caption: "Extraction, modeling & BI",
      items: [
        "Python (Pandas / NumPy)",
        "OTA Price Scrapers",
        "Google Maps Extraction",
        "SQL / Window Functions",
        "MySQL & PostgreSQL",
        "Power BI & DAX",
      ],
    },
    {
      id: "sg-backend",
      title: "Backend & Systems",
      caption: "Production APIs & orchestration",
      items: [
        "Java 17",
        "Spring Boot",
        "Hibernate / JPA",
        "REST APIs & JWT",
        "Razorpay Integration",
        "Remote Mobile Triggers",
      ],
    },
    {
      id: "sg-frontend",
      title: "Frontend & Motion",
      caption: "Interfaces & fluid physics",
      items: [
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "React Bits",
        "Design Systems",
      ],
    },
  ],
  contact: {
    heading: "Initiate a conversation",
    subtitle:
      "Available for AI Engineer, Automation Systems, and Full-Stack roles. Reach out directly or copy my email below.",
    formEndpoint: "https://formsubmit.co/suhailkhan6669@gmail.com",
    email: "suhailkhan6669@gmail.com",
    location: "Ghaziabad, India · Remote Worldwide",
    availabilityNote: "AI Engineer & Systems Builder",
    githubUrl: "https://github.com/suhailkhhhan",
    linkedinUrl: "https://www.linkedin.com/in/suhailkhan-india/",
    submitButtonLabel: "Send Transmission",
  },
  theme: {
    presetName: "Obsidian Precision",
    mode: "dark",
    bgPage: "#0A0A0A",
    bgSurface: "#111112",
    bgElevated: "#171719",
    textPrimary: "#FAFAFA",
    textSecondary: "#8E8E93",
    accent: "#FF4F00",
    accentSecondary: "#FF7A3D",
    borderOpacity: 0.09,
    cardRadius: 16,
    glassBlur: 16,
    fontDisplay: "Inter",
    fontBody: "Inter",
    fontMono: "JetBrains Mono",
    fontScale: 1,
    backgroundMode: "hairline-grid",
    backgroundGradient:
      "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(255, 79, 0, 0.09), transparent 70%), linear-gradient(180deg, #0A0A0A 0%, #111112 100%)",
    backgroundImageUrl: "",
    backgroundImageOpacity: 0.22,
    backgroundImageBlur: 4,
    grainEnabled: false,
    gridCellSize: 48,
    animations: {
      blurText: true,
      decryptedText: true,
      shinyText: true,
      spotlightCards: true,
      magnetButtons: true,
      macDock: true,
      springSpeed: "balanced",
    },
  },
};
