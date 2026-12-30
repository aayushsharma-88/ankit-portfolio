export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  datasetScale: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  accentColor: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  coursework: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
}

export const portfolioData = {
  personal: {
    name: "Ankit Sharma",
    brandName: "Ankit",
    role: "Data Analyst",
    heroHeadline: "INSIGHTS",
    heroSublineOne: "Data that informs.",
    heroSublineTwo: "Insights that drive.",
    availabilityLabel: "AVAILABLE FOR",
    availabilityStatus: "Data Analyst Roles & Analytics Projects",
    location: "Ghaziabad, Uttar Pradesh",
    email: "iamankit9310r@gmail.com",
    phone: "+91 9810135541",
    linkedin: "https://www.linkedin.com/in/ankit-sharma-6934b7397/",
    photoSrc: "/ankit-photo.jpg",
    resumeSrc: "/Ankit_Sharma_Resume.jpg",
    resumeDownloadName: "Ankit_Sharma_Resume.jpg",
    summary:
      "Data Analyst with hands-on experience in SQL, Python, Power BI, Tableau, and exploratory data analysis for transforming raw data into business insights. Skilled in data profiling, cleaning, dashboard development, statistical analysis, and machine learning model interpretation. Experienced in building interactive dashboards, generating actionable recommendations, and communicating analytical findings to support business decision-making. Strong understanding of BI reporting, KPI tracking, and cross-functional collaboration across analytics projects.",
    highlightCard: {
      quote:
        "Transforming raw datasets into executive-ready Power BI & Tableau dashboards, statistical insights, and predictive R² models.",
      caption: "ANKIT SHARMA",
      subcaption: "BCA · SKILL CIRCLE DATA ANALYTICS",
    },
    quickMetrics: [
      { label: "27K+", detail: "Retail SKUs Analyzed" },
      { label: "367", detail: "Loan Records Profiled" },
      { label: "R²", detail: "Predictive ML Models" },
      { label: "BI", detail: "Power BI & Tableau" },
    ],
  },

  skillCategories: [
    {
      id: "programming",
      title: "Programming & Querying",
      subtitle: "Core data manipulation & logic",
      items: ["Python", "SQL", "Excel", "C / C++"],
    },
    {
      id: "libraries-ml",
      title: "Libraries & Machine Learning",
      subtitle: "Modeling, statistics & plotting",
      items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    },
    {
      id: "data-analysis",
      title: "Data Analysis & Quality",
      subtitle: "End-to-end analytical rigor",
      items: [
        "Exploratory Data Analysis (EDA)",
        "Data Profiling",
        "Data Cleaning",
        "Statistical Analysis",
        "Data Validation",
        "Data Quality Assessment",
      ],
    },
    {
      id: "business-intelligence",
      title: "Business Intelligence",
      subtitle: "Executive reporting & KPIs",
      items: [
        "Power BI",
        "Tableau",
        "Dashboard Development",
        "KPI Reporting",
        "Business Intelligence Reporting",
      ],
    },
    {
      id: "cs-foundations",
      title: "Computer Science Foundations",
      subtitle: "Academic engineering core",
      items: [
        "Database Management Systems (DBMS)",
        "Data Structures & Algorithms",
        "Operating Systems",
        "Computer Networks",
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: "loan-approval-eda",
      title: "Loan Approval Exploratory Data Analysis",
      category: "Financial Analytics & BI",
      datasetScale: "367 Loan Records",
      summary:
        "End-to-end data profiling, validation, and exploratory analysis on loan approval records paired with interactive Power BI and Tableau dashboards.",
      technologies: [
        "Python",
        "Pandas",
        "Seaborn",
        "Matplotlib",
        "Power BI",
        "Tableau",
      ],
      highlights: [
        "Performed data profiling, validation, and exploratory analysis on a loan approval dataset containing 367 records.",
        "Built interactive Power BI/Tableau dashboards to visualize approval trends, applicant demographics, and regional KPIs.",
        "Identified business drivers influencing loan approvals through statistical analysis and visualization.",
        "Generated actionable insights supporting business decision-making.",
      ],
      accentColor: "#EA580C",
    },
    {
      id: "ev-renewable-prediction",
      title: "US Electric Car Registrations & Renewable Energy Prediction",
      category: "Predictive Modeling & Sustainability",
      datasetScale: "Linear Regression · R² Evaluation",
      summary:
        "Predictive Linear Regression modeling and executive analytical dashboards tracking EV adoption and renewable energy production.",
      technologies: ["Python", "Pandas", "Scikit-learn", "Seaborn"],
      highlights: [
        "Built predictive Linear Regression models using Scikit-learn and interpreted model performance using R² metrics.",
        "Developed analytical dashboards summarizing EV adoption, renewable energy production, and growth trends.",
        "Translated machine learning outputs into business insights for sustainability planning.",
        "Created executive-ready visualizations supporting strategic decisions.",
      ],
      accentColor: "#F97316",
    },
    {
      id: "bigbasket-pricing-analysis",
      title: "BigBasket Product Pricing & Discount Analysis",
      category: "Retail & E-Commerce Intelligence",
      datasetScale: "27,000+ Retail Products",
      summary:
        "Large-scale retail exploratory analysis and Power BI pricing intelligence across 27,000+ products, discounts, and customer ratings.",
      technologies: [
        "Python",
        "Pandas",
        "Seaborn",
        "Matplotlib",
        "Power BI",
      ],
      highlights: [
        "Performed exploratory data analysis on over 27,000 retail products.",
        "Built Power BI dashboards tracking pricing, discounts, customer ratings, and category performance.",
        "Identified pricing opportunities using statistical analysis and trend identification.",
        "Generated business recommendations in inventory optimization and pricing strategies.",
      ],
      accentColor: "#C2410C",
    },
  ] satisfies ProjectItem[],

  education: [
    {
      id: "bca-ccsu",
      degree: "Bachelor of Computer Application (BCA)",
      institution: "Chaudhary Charan Singh University",
      period: "2022 – 2025",
      location: "Ghaziabad, Uttar Pradesh",
      coursework: [
        "Programming in C/C++",
        "Python Programming",
        "Database Management Systems (DBMS)",
        "Data Structures & Algorithms",
        "Operating Systems",
        "Computer Networks",
      ],
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      id: "skill-circle-da",
      title: "Data Analytics Certificate",
      issuer: "Skill Circle",
      period: "07/2025 – 01/2026",
    },
    {
      id: "emax-coa",
      title: "Certificate in Office Automation (COA)",
      issuer: "E-MAX",
      period: "05/2024 – 08/2024",
    },
  ] satisfies CertificationItem[],
};
