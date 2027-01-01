import type { PortfolioConfig } from "@/types/portfolio";

export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  version: 2,
  updatedAt: "2027-01-01T00:00:00.000Z",
  site: {
    pageTitle: "Suhail Khan | Data Analyst & BI Engineer",
    brandName: "Suhail Khan",
    brandTag: "DATA ANALYTICS · BI",
    navItems: [
      { id: "nav-projects", label: "Case Studies", href: "#projects" },
      { id: "nav-skills", label: "Stack", href: "#skills" },
      { id: "nav-workflow", label: "Process", href: "#workflow" },
      { id: "nav-experience", label: "Experience", href: "#experience" },
      { id: "nav-engineering", label: "Engineering", href: "#engineering" },
      { id: "nav-contact", label: "Contact", href: "#contact" },
    ],
    sectionOrder: [
      "projects",
      "skills",
      "workflow",
      "experience",
      "engineering",
      "contact",
    ],
    footerText: "Suhail Khan · Data Analytics & Business Intelligence",
    copyrightYear: "2027",
  },
  hero: {
    availabilityText: "Open to Data Analyst & BI roles",
    name: "Suhail Khan",
    roleLine: "Data Analyst — SQL, Python & Power BI",
    summary:
      "I turn raw, multi-table operational datasets into clear business decisions—cleaning and modeling data in Python and SQL, then building Power BI dashboards structured around stakeholder questions rather than vanity charts.",
    portraitUrl: "assets/Image/Personal_Photo.jpg",
    resumeUrl: "Suhail_Khan_Data_Analyst_Resume.pdf",
    resumeLabel: "Download Resume",
    secondaryCtaLabel: "GitHub Profile",
    secondaryCtaUrl: "https://github.com/suhailkhhhan/",
    stats: [
      {
        id: "stat-hr",
        value: 4410,
        suffix: "+",
        label: "HR employee records modeled",
        detail: "Attrition drivers & risk modeling",
      },
      {
        id: "stat-retail",
        value: 3900,
        suffix: "+",
        label: "Purchase transactions analyzed",
        detail: "Cohort & revenue segmentation",
      },
      {
        id: "stat-tables",
        value: 6,
        suffix: "-table",
        label: "Normalized banking schema",
        detail: "5-page Power BI DAX report",
      },
    ],
  },
  sections: {
    projects: {
      visible: true,
      heading: "Analytics",
      highlight: "Case Studies",
      subtitle:
        "Each case study follows one discipline: a real business question, reproducible SQL and Python preparation, and quantified findings for stakeholders.",
    },
    skills: {
      visible: true,
      heading: "Technical",
      highlight: "Stack",
      subtitle:
        "Core analytics, relational database, and backend engineering tools used across production-style case studies.",
    },
    workflow: {
      visible: true,
      heading: "End-to-End",
      highlight: "Analytics Process",
      subtitle:
        "A repeatable pipeline from messy CSV and transactional exports to modeled SQL views and decision-ready Power BI reports.",
    },
    experience: {
      visible: true,
      heading: "Experience &",
      highlight: "Credentials",
      subtitle:
        "Hands-on internships and verified cloud/engineering training.",
    },
    engineering: {
      visible: true,
      heading: "Backend",
      highlight: "Engineering Work",
      subtitle:
        "Systems built alongside analytics work—understanding how transactional APIs and schemas generate clean data upstream.",
    },
    contact: {
      visible: true,
      heading: "Let's",
      highlight: "Connect",
      subtitle:
        "Reach out for Data Analyst, Business Intelligence, or SQL/Power BI opportunities.",
    },
  },
  projects: [
    {
      id: "proj-hr-attrition",
      title: "Employee Attrition & HR Analytics",
      category: "analytics",
      badge: "HR Analytics · Risk Modeling",
      techStack: [
        "Python",
        "Pandas",
        "MySQL",
        "Power BI",
        "DAX",
        "scikit-learn",
      ],
      summary:
        "End-to-end attrition analysis of 4,410 IBM HR records combining MySQL segmentation, Power BI KPI slicing, and logistic regression risk estimation.",
      businessQuestion:
        "Which departments, age bands, and workplace factors drive voluntary employee attrition—and can attrition risk be estimated from HR records?",
      approach: [
        "Cleaned 4,410 employee records, standardized categories, and encoded variables in Python (Pandas, NumPy).",
        "Loaded structured HR tables into MySQL and queried attrition rates across department, role, age band, and travel frequency.",
        "Built an interactive Power BI DAX dashboard and trained a logistic regression baseline in scikit-learn.",
      ],
      keyFinding:
        "Overall attrition sits at 16.12%, peaking among employees aged 18–25 (35.77%) and in Human Resources (30.16%). Poor work-life balance (31.38%) and frequent travel (24.91% vs. 8.00% non-travelers) show the strongest attrition spikes.",
      recommendation:
        "Prioritize early-career retention programs for the 18–25 cohort, audit workload in high-turnover teams, and revise travel-heavy role policies.",
      imageUrl: "assets/Image/hr-attrition-dashboard.jpg",
      codeUrl: "https://github.com/suhailkhhhan/employee-attrition-hr-analytics",
      featured: true,
    },
    {
      id: "proj-customer-behavior",
      title: "Customer Shopping Behavior Analysis",
      category: "analytics",
      badge: "Retail · Cohort Segmentation",
      techStack: ["Python", "Pandas", "PostgreSQL", "SQL", "Power BI", "Excel"],
      summary:
        "Cohort, shipping-tier, and subscription revenue breakdown across 3,900+ customer purchase records using PostgreSQL and Power BI.",
      businessQuestion:
        "Which customer segments, shipping options, and discount mechanics contribute disproportionately to order value and repeat revenue?",
      approach: [
        "Cleaned and deduplicated 3,900+ purchase records and engineered customer tenure/frequency features in Pandas.",
        "Loaded normalized tables into PostgreSQL and wrote SQL queries for category, segment, and subscription revenue.",
        "Designed an interactive Power BI dashboard segmenting New, Returning, and Loyal buyers.",
      ],
      keyFinding:
        "Express Shipping customers spent 12% more per order; subscription holders generated significantly higher revenue, and targeted discounts drove higher spend among premium-tier buyers.",
      recommendation:
        "Bundle express shipping thresholds into loyalty tiers and promote subscription conversion immediately after a customer's second order.",
      imageUrl: "assets/Image/dashboard-placeholder.png",
      codeUrl: "https://github.com/suhailkhhhan/customer_behavior_analysis",
      featured: true,
    },
    {
      id: "proj-banking-bi",
      title: "Banking & Financial BI Dashboard",
      category: "analytics",
      badge: "Finance · 6-Table Relational BI",
      techStack: ["Python", "Pandas", "MySQL", "SQL Views", "Power BI", "DAX"],
      summary:
        "Relational MySQL warehouse across six banking datasets powering a 5-page Power BI executive, branch, loan risk, and channel dashboard.",
      businessQuestion:
        "How do branch deposits, customer demographics, loan portfolio health, credit utilization, and transaction channels perform across the bank?",
      approach: [
        "Validated primary/foreign keys and standardized 6 banking CSV datasets (Customers, Accounts, Transactions, Loans, Credit Cards, Branches) in Pandas.",
        "Designed a normalized MySQL schema with reusable SQL reporting views using JOINs, CASE logic, and window functions.",
        "Built a 5-page Power BI report: Executive Overview, Customer Insights, Branch Performance, Loans & Credit Risk, and Channels.",
      ],
      keyFinding:
        "Unified fragmented operational exports into one relational MySQL model, enabling drill-down across branch rankings, loan status, credit utilization, and monthly channel success rates.",
      recommendation:
        "Review branch deposit-to-loan ratios weekly via the SQL reporting views and flag elevated credit-utilization accounts before delinquency.",
      imageUrl: "assets/Image/banking-bi-dashboard.png",
      codeUrl: "https://github.com/suhailkhhhan/banking-bi-dashboard",
      featured: false,
    },
    {
      id: "proj-ola-rides",
      title: "OLA Ride Analytics Dashboard",
      category: "analytics",
      badge: "Mobility · Operations BI",
      techStack: ["Python", "NumPy", "MySQL", "Power BI", "Excel"],
      summary:
        "Operational ride-booking analysis tracking booking status, cancellation drivers, payment method mix, and customer vs. driver ratings.",
      businessQuestion:
        "What operational factors drive ride cancellations, and how do revenue, ride distance, and ratings vary by vehicle category and payment mode?",
      approach: [
        "Preprocessed raw ride booking logs in Python and Excel, resolving missing timestamps and status categories.",
        "Wrote MySQL aggregations across booking status, cancellation reasons, payment channels, and vehicle types.",
        "Delivered multi-view Power BI dashboards covering Overview, Revenue, Cancellations, and Ratings.",
      ],
      keyFinding:
        "Isolated peak cancellation windows and separated driver-side vs. customer-side cancellation patterns alongside revenue concentration across payment methods and vehicle classes.",
      recommendation:
        "Rebalance driver supply during peak-hour cancellation spikes and nudge cash-heavy corridors toward digital checkout incentives.",
      imageUrl: "assets/Image/dashboard-placeholder2.png",
      codeUrl: "https://github.com/suhailkhhhan/ola-ride-analytics-dashboard",
      featured: false,
    },
    {
      id: "proj-url-shortener",
      title: "URL Shortener Service",
      category: "engineering",
      badge: "Backend · REST API",
      techStack: ["Java", "Spring Boot", "MySQL", "REST API"],
      summary:
        "Full-stack URL shortening service with low-latency redirect handling and click-tracking telemetry stored in a relational MySQL backend.",
      businessQuestion:
        "How can link resolution and usage telemetry be logged cleanly in a relational schema for downstream analytics?",
      approach: [
        "Implemented REST endpoints in Spring Boot for short-code generation, validation, and HTTP redirection.",
        "Persisted click timestamps and link metadata in MySQL for reliable usage aggregation.",
      ],
      keyFinding:
        "Clean schema separation between link definitions and click events makes traffic trend queries fast without locking writes.",
      recommendation:
        "Extend with daily materialized click summaries and rate limiting for public deployments.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/url-shortener-springboot",
      featured: false,
    },
    {
      id: "proj-mediflow",
      title: "MediFlow System",
      category: "engineering",
      badge: "Backend · RBAC & JWT",
      techStack: ["Java", "Spring Boot", "Hibernate", "MySQL", "JWT"],
      summary:
        "Layered REST backend (Controller → Service → Repository) featuring stateless JWT authentication and role-based access control.",
      businessQuestion:
        "How should healthcare operational workflows enforce strict role permissions while maintaining clean relational auditability?",
      approach: [
        "Structured clean MVC layers with Hibernate ORM mappings over MySQL.",
        "Secured endpoints with stateless JWT authentication and role-based authorization guards.",
      ],
      keyFinding:
        "Decoupled service boundaries keep authentication, validation, and relational persistence maintainable.",
      recommendation:
        "Add structured audit logs and OpenAPI contract documentation for client integrations.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/Medi-Flow",
      featured: false,
    },
  ],
  skills: [
    {
      id: "sk-python",
      name: "Python",
      category: "Analytics & BI",
      iconKey: "python",
      proficiency: "Pandas · NumPy · EDA",
    },
    {
      id: "sk-sql",
      name: "SQL",
      category: "Data & Databases",
      iconKey: "sql",
      proficiency: "Window Functions · CTEs",
    },
    {
      id: "sk-powerbi",
      name: "Power BI",
      category: "Analytics & BI",
      iconKey: "powerbi",
      proficiency: "DAX · Data Modeling",
    },
    {
      id: "sk-excel",
      name: "Excel",
      category: "Analytics & BI",
      iconKey: "excel",
      proficiency: "Pivot · Power Query",
    },
    {
      id: "sk-mysql",
      name: "MySQL",
      category: "Data & Databases",
      iconKey: "mysql",
      proficiency: "Schemas · Views · Joins",
    },
    {
      id: "sk-postgres",
      name: "PostgreSQL",
      category: "Data & Databases",
      iconKey: "postgresql",
      proficiency: "Cohort & Funnel SQL",
    },
    {
      id: "sk-java",
      name: "Java",
      category: "Backend & Web",
      iconKey: "java",
      proficiency: "OOP · Core Systems",
    },
    {
      id: "sk-spring",
      name: "Spring Boot",
      category: "Backend & Web",
      iconKey: "springboot",
      proficiency: "REST APIs · JWT · JPA",
    },
    {
      id: "sk-html",
      name: "HTML5",
      category: "Backend & Web",
      iconKey: "html",
      proficiency: "Semantic Markup",
    },
    {
      id: "sk-css",
      name: "CSS3",
      category: "Backend & Web",
      iconKey: "css",
      proficiency: "Responsive Systems",
    },
  ],
  workflow: [
    {
      id: "wf-1",
      stepNumber: "01",
      title: "Raw Data Ingestion",
      toolTag: "CSV · Excel · SQL",
      summary:
        "Audit source exports, schema contracts, and business definitions before touching visuals.",
      deliverable: "Data dictionary & problem framing",
    },
    {
      id: "wf-2",
      stepNumber: "02",
      title: "Cleaning & Validation",
      toolTag: "Python · Pandas",
      summary:
        "Deduplicate records, fix data types, handle nulls, and verify primary/foreign key integrity.",
      deliverable: "Reproducible cleaning notebook",
    },
    {
      id: "wf-3",
      stepNumber: "03",
      title: "Relational Modeling",
      toolTag: "MySQL · PostgreSQL",
      summary:
        "Normalize tables and author SQL views with CTEs, window functions, and KPI aggregations.",
      deliverable: "Validated SQL reporting layer",
    },
    {
      id: "wf-4",
      stepNumber: "04",
      title: "Exploratory Analysis",
      toolTag: "Pandas · NumPy · SQL",
      summary:
        "Quantify cohort trends, outliers, attrition drivers, and revenue concentration.",
      deliverable: "Statistical & trend summary",
    },
    {
      id: "wf-5",
      stepNumber: "05",
      title: "Power BI Dashboarding",
      toolTag: "Power BI · DAX",
      summary:
        "Build star-schema models, DAX measures, and clean executive + drill-down pages.",
      deliverable: "Interactive .pbix decision report",
    },
    {
      id: "wf-6",
      stepNumber: "06",
      title: "Stakeholder Action",
      toolTag: "Recommendations",
      summary:
        "Translate metrics into concrete retention, pricing, or operational next steps.",
      deliverable: "Actionable business brief",
    },
  ],
  experience: [
    {
      id: "exp-oasis",
      role: "Java Developer Intern",
      organization: "Oasis Infobyte",
      period: "2025",
      location: "Remote",
      highlights: [
        "Built core Java applications including an ATM interface simulation and number guessing game.",
        "Applied object-oriented design and modular control flow across structured deliverables.",
        "Practiced debugging, edge-case handling, and clean code structure.",
      ],
      certificateImageUrl: "assets/Image/infoByte_Certification.jpeg",
      certificateTitle: "Oasis Infobyte Internship Certificate",
    },
    {
      id: "exp-smartinternz",
      role: "Cloud & AI Labs Trainee",
      organization: "SmartInternz",
      period: "2024",
      location: "Remote",
      highlights: [
        "Completed hands-on Google Cloud labs covering cloud fundamentals and deployment workflows.",
        "Built applied experiments with Gemini and Vertex AI.",
        "Strengthened backend and cloud data foundation alongside analytics tooling.",
      ],
      certificateImageUrl: "assets/Image/smartinternz_Certification2.jpeg",
      certificateTitle: "SmartInternz Cloud & AI Certificate",
    },
  ],
  contact: {
    formEndpoint: "https://formsubmit.co/suhailkhan6669@gmail.com",
    email: "suhailkhan6669@gmail.com",
    location: "Ghaziabad, Uttar Pradesh, India",
    availabilityNote: "Data Analyst — SQL, Python & Power BI",
    githubUrl: "https://github.com/suhailkhhhan/",
    linkedinUrl: "https://www.linkedin.com/in/suhail-khan-053a27372",
    submitButtonLabel: "Send Message",
  },
  theme: {
    presetName: "Graphite Studio",
    mode: "dark",
    bgPage: "#070708",
    bgSurface: "#111114",
    bgElevated: "#18181c",
    textPrimary: "#f1f1f3",
    textSecondary: "#9ca3af",
    accent: "#10b981",
    accentSecondary: "#22d3ee",
    borderOpacity: 0.1,
    cardRadius: 20,
    glassBlur: 20,
    fontDisplay: "Geist",
    fontBody: "Geist",
    fontMono: "Geist Mono",
    fontScale: 1,
    backgroundMode: "cursor-grid",
    backgroundGradient:
      "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(16, 185, 129, 0.14), transparent 70%), linear-gradient(180deg, #070708 0%, #0d0e12 100%)",
    backgroundImageUrl: "",
    backgroundImageOpacity: 0.25,
    backgroundImageBlur: 4,
    grainEnabled: true,
    gridCellSize: 56,
    animations: {
      blurText: true,
      spotlightCards: true,
      magnetButtons: true,
      countUpMetrics: true,
      skillMarquee: true,
      springSpeed: "balanced",
    },
  },
};
