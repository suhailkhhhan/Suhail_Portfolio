import type { PortfolioConfig } from "@/types/portfolio";

export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  version: 7,
  updatedAt: "2027-01-02T11:00:00.000Z",
  site: {
    pageTitle: "Suhail Khan — Data Analyst & Software Engineer",
    brandName: "Suhail Khan",
    brandTag: "Data & Systems",
    navItems: [
      { id: "nav-exp", label: "Experience", href: "#experience" },
      { id: "nav-proj", label: "Projects", href: "#projects" },
      { id: "nav-skills", label: "Skills & Credentials", href: "#skills" },
      { id: "nav-contact", label: "Contact", href: "#contact" },
    ],
    sectionOrder: ["experience", "projects", "skills", "contact"],
    footerText: "Suhail Khan · Ghaziabad, India",
    copyrightYear: "2027",
  },
  hero: {
    availabilityText: "Open to Data Analyst & Software Engineering roles",
    eyebrowCommand: "Ghaziabad, India · Remote & On-site",
    headlinePrefix: "Turning raw data and",
    headlineAccent: "automated pipelines",
    headlineSuffix: "into reliable systems",
    roleLine: "Data Analyst Intern at GetRoomBookings · B.Tech CSE (8.0 CGPA)",
    summary:
      "Data Analyst and Computer Science graduate combining Python, SQL, Power BI, and Playwright scraping with Java and Spring Boot engineering. Currently automating OTA discovery and competitor pricing at GetRoomBookings.",
    portraitUrl: "assets/Image/Personal_Photo.jpg",
    showPortrait: true,
    resumeUrl: "Suhail_Khan_Data_Analyst_Resume.pdf",
    resumeLabel: "Resume PDF",
    primaryCtaLabel: "Explore work",
    primaryCtaHref: "#projects",
    stats: [
      {
        id: "stat-noida",
        value: "~1,000",
        label: "Hotels mapped",
        detail: "Noida discovery -> 50 sales leads",
      },
      {
        id: "stat-hr",
        value: "4,410",
        label: "HR records analyzed",
        detail: "16.12% overall attrition rate",
      },
      {
        id: "stat-cust",
        value: "3,900+",
        label: "Customer transactions",
        detail: "PostgreSQL & Power BI cohorts",
      },
      {
        id: "stat-cgpa",
        value: "8.0 / 10",
        label: "B.Tech CSE CGPA",
        detail: "RKGIT Ghaziabad · 2022–2026",
      },
    ],
  },
  sections: {
    experience: {
      visible: true,
      eyebrow: "Experience",
      heading: "Production analytics and",
      highlight: "engineering internships",
      subtitle:
        "Hotel OTA discovery, compset automation, and data cleansing at GetRoomBookings alongside Java and Cloud foundations.",
    },
    projects: {
      visible: true,
      eyebrow: "Selected work",
      heading: "BI dashboards and",
      highlight: "backend systems",
      subtitle:
        "Four end-to-end SQL, Python, and Power BI analytics projects paired with four Java, Spring Boot, and Gemini AI systems.",
    },
    skills: {
      visible: true,
      eyebrow: "Capabilities & credentials",
      heading: "Technical stack,",
      highlight: "education & certificates",
      subtitle:
        "Core analytical and engineering tooling verified across internships, academic coursework, and industry certifications.",
    },
    contact: {
      visible: true,
      eyebrow: "Contact",
      heading: "Start a",
      highlight: "conversation",
      subtitle:
        "Available for entry-level Data Analyst, Business Intelligence, Automation, and Software Engineer roles.",
    },
  },
  experience: [
    {
      id: "exp-getroombookings",
      role: "Data Analyst Intern",
      organization: "GetRoomBookings",
      badge: "Current · Aug 2026 – Present",
      period: "Aug 2026 – Present",
      location: "Remote / India",
      summary:
        "Handling hotel pricing intelligence, Google Maps & OTA discovery scraping, Pandas data standardization, and scheduled competitor-set (compset) price extraction.",
      architectureFlow: [
        "~1,000 Noida hotels scraped",
        "~80% matched on MakeMyTrip",
        "~200 unlisted cleaned in Pandas",
        "50 verified sales leads",
      ],
      pillars: [
        {
          id: "grb-discovery",
          title: "Google Maps & OTA Discovery",
          tag: "Python · Playwright",
          description:
            "Built a discovery pipeline extracting Noida hotel names and Google Maps URLs and verifying listing coverage across MakeMyTrip, Agoda, and Expedia (~80% MMT coverage).",
          metricBadge: "~1,000 hotels",
        },
        {
          id: "grb-leads",
          title: "Pandas Cleansing & Lead Delivery",
          tag: "Data Quality",
          description:
            "Deduplicated records and standardized missing values, inconsistent hotel names, and price formats, narrowing ~200 unlisted properties to 50 verified leads for sales outreach.",
          metricBadge: "50 leads",
        },
        {
          id: "grb-compset",
          title: "Compset Price Extraction",
          tag: "Scheduled Automation",
          description:
            "Rebuilt competitor-set hotel price extraction—previously done in Power Automate—as a scheduled Python + Playwright script with automated Excel report generation.",
          metricBadge: "Auto Excel",
        },
        {
          id: "grb-ai",
          title: "AI-Assisted Normalization",
          tag: "Claude · ChatGPT",
          description:
            "Combined Pandas rules with Claude, ChatGPT, and Google Sheets AI workflows to normalize messy hospitality entity names and speed up verification.",
          metricBadge: "Clean schemas",
        },
      ],
      highlights: [
        "Found ~1,000 hotels across Noida via Google Maps + Playwright (~80% already listed on MakeMyTrip).",
        "Narrowed ~200 unlisted properties down to 50 verified hotels delivered to the sales team.",
        "Replaced manual Power Automate runs with scheduled Python + Playwright Excel compset reporting.",
      ],
    },
    {
      id: "exp-oasis",
      role: "Java Development Intern",
      organization: "Oasis Infobyte",
      badge: "Internship",
      period: "Completed",
      location: "Remote",
      summary:
        "Built interactive Java applications including an ATM banking interface and console game modules with clean object-oriented design.",
      architectureFlow: ["OOP Design", "Exception Handling", "Java Console UI"],
      pillars: [],
      highlights: [
        "Engineered ATM interface simulation and interactive console workflows in core Java.",
        "Applied modular control flow, input validation, and structured error handling.",
      ],
      certificateImageUrl: "assets/Image/oasis-infobyte-certificate.jpeg",
      certificateTitle: "Oasis Infobyte Internship Certificate",
    },
    {
      id: "exp-smartinternz",
      role: "Google Cloud & Generative AI Trainee",
      organization: "SmartInternz",
      badge: "Training",
      period: "Completed",
      location: "Remote",
      summary:
        "Completed Google Cloud deployment labs and prototyped applied generative AI workflows using Gemini and Vertex AI.",
      architectureFlow: ["Google Cloud", "Vertex AI", "Gemini Workflows"],
      pillars: [],
      highlights: [
        "Completed cloud foundation labs and service deployment exercises.",
        "Prototyped prompt-driven AI workflows with Gemini and Vertex AI.",
      ],
      certificateImageUrl: "assets/Image/smartinternz-certificate.jpeg",
      certificateTitle: "SmartInternz Cloud & AI Certificate",
    },
  ],
  projects: [
    {
      id: "sys-hr-attrition",
      title: "Employee Attrition & HR Analytics Dashboard",
      category: "data-bi",
      badge: "Aug – Sep 2026 · 4,410 records",
      architectureFlow: [
        "4,410 HR Records",
        "Pandas + Seaborn EDA",
        "MySQL Queries",
        "Power BI DAX View",
      ],
      techStack: ["Python", "Pandas", "Matplotlib", "Seaborn", "MySQL", "Power BI", "DAX"],
      summary:
        "Diagnosed employee churn across 4,410 records using Python, MySQL, and Power BI DAX KPIs to surface department and age-band attrition drivers.",
      problemStatement:
        "HR teams need clear quantitative visibility into which age bands, departments, and roles drive unexpected turnover.",
      architectureNotes: [
        "Cleaned and explored 4,410 employee records in Python (Pandas, Matplotlib, Seaborn) and segmented cohorts in MySQL.",
        "Built an interactive Power BI dashboard with DAX KPI cards and multi-dimensional attrition trend views.",
      ],
      impactOutcome:
        "Isolated 16.12% overall attrition peaking at 35.7% among ages 18–25 and 30.16% in Human Resources.",
      imageUrl: "assets/Image/hr-attrition-dashboard.jpg",
      codeUrl: "https://github.com/suhailkhhhan/employee-attrition-hr-analytics",
      featured: true,
    },
    {
      id: "sys-customer-behavior",
      title: "Customer Shopping Behavior Analysis",
      category: "data-bi",
      badge: "Jun – Jul 2026 · 3,900+ records",
      architectureFlow: [
        "3,900+ Transactions",
        "Pandas Cleaning",
        "MySQL / PostgreSQL",
        "Power BI Drill-Through",
      ],
      techStack: ["Python", "Pandas", "MySQL", "PostgreSQL", "Excel", "Power BI"],
      summary:
        "Analyzed 3,900+ customer purchase transactions in Python, SQL, and Excel, turning raw logs into a self-service Power BI reporting tool.",
      problemStatement:
        "Merchandising teams lacked clarity on how shipping tiers, discounts, and subscription status affect revenue and repeat orders.",
      architectureNotes: [
        "Standardized 3,900+ transaction records with Pandas, SQL queries, and Excel validation.",
        "Created an interactive Power BI dashboard featuring KPI cards, slicers, and drill-through filters.",
      ],
      impactOutcome:
        "Revealed key revenue sources across age groups, categories, and subscription segments.",
      imageUrl: "assets/Image/customer-behavior-dashboard.png",
      codeUrl: "https://github.com/suhailkhhhan/customer_behavior_analysis",
      featured: true,
    },
    {
      id: "sys-banking-bi",
      title: "Banking & Financial Analytics Dashboard",
      category: "data-bi",
      badge: "5-Page Suite · 6 CSV Sources",
      architectureFlow: [
        "6 Banking CSVs",
        "Python Validation",
        "MySQL SQL Views",
        "5-Page Power BI",
      ],
      techStack: ["Power BI", "DAX", "MySQL", "SQL Views", "Python"],
      summary:
        "5-page Power BI executive suite spanning Customer Insights, Branch Performance, Loans & Credit Risk, and Transaction Channels.",
      problemStatement:
        "Disconnected customer, loan, card, and branch tables obscured credit risk exposure and branch deposit performance.",
      architectureNotes: [
        "Validated primary/foreign keys across 6 banking datasets in Python prior to MySQL loading.",
        "Engineered SQL reporting views using window functions, JOINs, and CASE aggregations feeding DAX models.",
      ],
      impactOutcome:
        "Unified branch deposit rankings, loan risk segmentation, and channel transaction KPIs into one report.",
      imageUrl: "assets/Image/banking-bi-dashboard.png",
      codeUrl: "https://github.com/suhailkhhhan/banking-bi-dashboard",
      featured: false,
    },
    {
      id: "sys-ola-rides",
      title: "OLA Ride Operations Dashboard",
      category: "data-bi",
      badge: "71.2K Bookings · 24M Value",
      architectureFlow: [
        "71.2K Ride Logs",
        "Python & Excel",
        "MySQL Aggregations",
        "Power BI Multi-View",
      ],
      techStack: ["Python", "NumPy", "MySQL", "Power BI", "Excel"],
      summary:
        "Mobility analytics suite tracking 71.2K bookings across Overview, Vehicle Type, Revenue, Cancellation, and Ratings views.",
      problemStatement:
        "High cancellation rates reduced fleet utilization without clear separation between driver-side and customer-side root causes.",
      architectureNotes: [
        "Processed ride logs in Python and Excel and authored MySQL aggregation queries.",
        "Built 4 interactive Power BI report pages comparing payment mix, vehicle revenue, and cancellation shares.",
      ],
      impactOutcome:
        "Quantified 62.18% completion vs. 17.88% driver-canceled and 10.13% customer-canceled breakdown across 24M booking value.",
      imageUrl: "assets/Image/ola-ride-dashboard.png",
      codeUrl: "https://github.com/suhailkhhhan/ola-ride-analytics-dashboard",
      featured: false,
    },
    {
      id: "sys-mediflow",
      title: "Medi-Flow — Clinic & Pharmacy System",
      category: "ai-systems",
      badge: "Full-Stack · Java & Spring Boot",
      architectureFlow: [
        "Prescription Queue",
        "Spring Boot API",
        "Store Inventory",
        "Razorpay Billing",
      ],
      techStack: ["Java", "Spring Boot", "MySQL", "REST API", "Razorpay", "HTML/CSS"],
      summary:
        "Full-stack clinic prescription, central/sub-store pharmacy stock tracking, automated billing reports, and Razorpay checkout.",
      problemStatement:
        "Multi-unit clinics face disconnected prescription queues, sub-store stockouts, and manual billing reconciliation.",
      architectureNotes: [
        "Implemented layered Controller, Service, and Repository architecture over MySQL.",
        "Tracked central-to-sub-store pharmacy inventory movements alongside Razorpay online payment integration.",
      ],
      impactOutcome:
        "Unified clinical prescriptions, pharmacy inventory ledgers, and digital billing in one system.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/Medi-Flow",
      featured: true,
    },
    {
      id: "sys-url-shortener",
      title: "URL Shortener Backend Service",
      category: "ai-systems",
      badge: "Backend · Spring Boot",
      architectureFlow: [
        "Long URL Input",
        "Short Code Mapping",
        "REST Endpoints",
        "SQL Persistence",
      ],
      techStack: ["Java", "Spring Boot", "REST API", "SQL"],
      summary:
        "Spring Boot microservice generating deterministic short links and handling fast HTTP redirects with relational persistence.",
      problemStatement:
        "Teams need lightweight, self-hosted link shortening with clean REST endpoints and persistent click/slug storage.",
      architectureNotes: [
        "Built REST controllers and service-layer slug encoding in Java + Spring Boot.",
        "Backed link mappings and redirect lookups with relational storage.",
      ],
      impactOutcome:
        "Clean REST API architecture for link creation, validation, and redirect resolution.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/url-shortener-springboot",
      featured: false,
    },
    {
      id: "sys-resume-analyzer",
      title: "ATS-Optimized Resume Analyzer",
      category: "ai-systems",
      badge: "Applied AI · Gemini API",
      architectureFlow: [
        "Resume Upload",
        "Text Extraction",
        "Gemini Analysis",
        "ATS Gap Score",
      ],
      techStack: ["Python", "Gemini API", "NLP", "Prompt Engineering"],
      summary:
        "Python tool leveraging Google Gemini to evaluate resumes against job descriptions and highlight missing ATS keywords.",
      problemStatement:
        "Job applicants struggle to see which domain skills and role keywords are missing before automated ATS screening.",
      architectureNotes: [
        "Parsed resume text in Python and structured role-alignment prompts for Gemini.",
        "Generated actionable keyword gaps, section feedback, and match summaries.",
      ],
      impactOutcome:
        "Automated structured ATS readiness evaluation and targeted skill-gap recommendations.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/Resume-Analyzer-",
      featured: false,
    },
    {
      id: "sys-hotel-reservation",
      title: "Hotel Reservation & User Notes APIs",
      category: "ai-systems",
      badge: "Java JDBC · Python API",
      architectureFlow: [
        "Java JDBC CRUD",
        "MySQL Reservations",
        "Python REST Notes",
        "Input Validation",
      ],
      techStack: ["Java", "JDBC", "MySQL", "Python", "REST API"],
      summary:
        "Relational Java + JDBC hotel room booking application paired with a Python REST API service for structured user notes.",
      problemStatement:
        "Demonstrates foundational transactional SQL state management in Java JDBC and lightweight Python API design.",
      architectureNotes: [
        "Implemented room booking, check-in lookup, and reservation updates via Java JDBC and MySQL.",
        "Built companion Python REST CRUD endpoints in User-Notes-API.",
      ],
      impactOutcome:
        "Clean relational CRUD operations across both JVM and Python backend stacks.",
      imageUrl: "",
      codeUrl: "https://github.com/suhailkhhhan/Hotel-Reservation",
      featured: false,
    },
  ],
  skillGroups: [
    {
      id: "sg-analysis",
      title: "Data Analysis & Python",
      caption: "Cleaning · EDA · Visualization",
      items: [
        "Python (Pandas, NumPy)",
        "Matplotlib & Seaborn",
        "Exploratory Data Analysis",
        "Data Cleaning & Deduplication",
        "Jupyter Notebook",
      ],
    },
    {
      id: "sg-sql",
      title: "SQL & Relational Databases",
      caption: "MySQL · PostgreSQL",
      items: [
        "MySQL & PostgreSQL",
        "Joins & Subqueries",
        "CTEs (Common Table Expressions)",
        "Window Functions",
        "Aggregate Views & MySQL Workbench",
      ],
    },
    {
      id: "sg-bi-excel",
      title: "BI & Microsoft Excel",
      caption: "Power BI · DAX · Reporting",
      items: [
        "Power BI & DAX",
        "KPI Reporting & Drill-Through",
        "PivotTables & Power Query",
        "XLOOKUP / VLOOKUP",
        "INDEX-MATCH",
      ],
    },
    {
      id: "sg-auto-dev",
      title: "Automation, AI & Backend",
      caption: "Playwright · Java · Spring Boot",
      items: [
        "Playwright Web Scraping",
        "Python Automation & Scheduling",
        "Power Automate & n8n (basic)",
        "Claude, ChatGPT & Gemini AI",
        "Java, Spring Boot & JDBC",
        "Git & GitHub",
      ],
    },
  ],
  education: [
    {
      id: "edu-btech",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Raj Kumar Goel Institute of Technology and Management, Ghaziabad",
      period: "2022 – 2026",
      score: "CGPA: 8.0 / 10",
    },
  ],
  certifications: [
    {
      id: "cert-forage",
      title: "Data Analytics Job Simulation",
      issuer: "Forage",
      year: "2026",
    },
    {
      id: "cert-simplilearn",
      title: "SQL for Data Analysis",
      issuer: "Simplilearn",
      year: "2026",
    },
    {
      id: "cert-linkedin",
      title: "Python Data Analysis",
      issuer: "LinkedIn Learning",
      year: "2026",
    },
    {
      id: "cert-webdesign",
      title: "Web Design Certification",
      issuer: "Certification",
      year: "2025",
      imageUrl: "assets/Image/Web_design_Certification.jpeg",
    },
  ],
  contact: {
    heading: "Let's work together",
    subtitle:
      "Open to entry-level Data Analyst, Business Intelligence, Automation, and Software Engineer roles.",
    formEndpoint: "https://formsubmit.co/suhailkhan6669@gmail.com",
    email: "suhailkhan6669@gmail.com",
    phone: "+91 88829 95170",
    location: "Ghaziabad, Uttar Pradesh · Remote",
    availabilityNote: "Data Analyst & Software Engineer",
    githubUrl: "https://github.com/suhailkhhhan",
    linkedinUrl: "https://www.linkedin.com/in/suhailkhan-india",
    submitButtonLabel: "Send message",
  },
  theme: {
    presetName: "Quiet Paper",
    mode: "light",
    bgPage: "#E7E5E0",
    bgSurface: "#F8F7F4",
    bgElevated: "#EFECE6",
    textPrimary: "#141416",
    textSecondary: "#6E6B63",
    accent: "#2B36FF",
    accentSecondary: "#1E28D6",
    borderOpacity: 0.08,
    cardRadius: 20,
    fontDisplay: "Geist",
    fontBody: "Geist",
    fontMono: "Geist Mono",
    fontScale: 1,
    backgroundMode: "solid",
    backgroundGradient: "linear-gradient(180deg, #E7E5E0 0%, #DFDCD5 100%)",
    backgroundImageUrl: "",
    backgroundImageOpacity: 0.25,
    backgroundImageBlur: 4,
    gridCellSize: 48,
    animations: {
      scrollReveals: true,
    },
  },
};
