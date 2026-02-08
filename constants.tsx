
import { ExperienceItem, Certification, Education } from './types';

export const PERSONAL_INFO = {
  name: "Md. Masrul Mollah",
  designations: "FCA(ICAB) ACA(ICAEW) ACMA CGMA(CIMA)",
  phone: "+88(0)1739573935",
  email: "masrulmollah@gmail.com",
  linkedin: "https://www.linkedin.com/in/masrulmollah/",
  profileImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200", // Serene professional mountain landscape
  cvUrl: "masrul-mollah-profile.pdf",
  summary: "Certified Chartered Accountant of ICAEW and ICAB and Certified Management Accountant of CIMA with 14.3 years of experience (4.3 years in Big-Four KPMG and 10.0 years in Unilever). Strategic Finance Leader with experience directing factory finance, FP&A, SNOP, supply chain and marketing finance, performance management, financial accounting & auditing and taxation. Digital skills include automation, data science and machine learning with Python and MS PowerBI.",
};

export const SKILLS = [
  { category: "Finance", items: ["Strategic FP&A", "Factory Finance", "Taxation & VAT", "Transfer Pricing", "S&OP", "Cost Management"] },
  { category: "Digital", items: ["Python", "Pandas/NumPy", "Scikit-learn", "MS PowerBI", "SAP ERP", "Automation"] },
  { category: "Leadership", items: ["Business Partnering", "Governance", "Change Management", "Team Building", "Process Optimization"] }
];

export const EXPERTISE = [
  "Finance Strategies & Business Portfolio Optimization",
  "Capital Investment & Resource Automation",
  "Budgetary Cost Governance & Savings Initiatives",
  "Financial Accounting & Reporting (Costing, Statutory)",
  "Financial Auditing & Supply Chain Controls",
  "FP&A, S&OP, and Comprehensive Forecasting",
  "Strategic Finance Business Partnering",
  "Data Analytics, Python Automation & Machine Learning",
  "Taxation (Direct/Indirect) & Transfer Pricing",
];

export const CERTIFICATIONS: Certification[] = [
  { title: "Associate Chartered Accountants", year: "2018", body: "ICAEW" },
  { title: "Associate Chartered Management Accountant", year: "2016", body: "CIMA" },
  { title: "Fellow Chartered Accountant", year: "2015", body: "ICAB" },
  { title: "Association of Chartered Certified Accountants", year: "Final", body: "ACCA" },
];

export const EDUCATION: Education[] = [
  { degree: "Professional Master’s in Applied Statistics and Data Science", year: "2022", institution: "Jahangirnagar University" },
  { degree: "Bachelor of Business Administration", year: "2011", institution: "Khulna University", major: "Finance (Major), Marketing (Minor)" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Factory Commercial Senior Manager (Head of Factory Finance)",
    company: "Unilever Bangladesh Limited",
    period: "June 2023 - Present",
    description: "Finance lead for a diverse portfolio of multi-site, high-volume manufacturing operations.",
    responsibilities: [
      "Drive factory finance strategy across cost, investment, manpower, automation, and portfolio",
      "Lead savings governance from identification to actual delivery",
      "Manage forecasting, planning, analysis, and performance for factory finance",
      "Oversee capital investment modeling, evaluation, and governance",
      "Develop and govern wastage reduction roadmap for production",
      "Automate factory finance reporting and build performance analytics systems"
    ],
    achievements: [
      "Successfully developed the factory masterplan, financial model, and business case",
      "Led the rollout of the factory re-set program and wastage reduction roadmap",
      "Achieved consistent cost reduction and delivered the highest manufacturing savings",
      "Built and launched 'SCF Cloud' for MIS and performance analytics"
    ]
  },
  {
    title: "Financial Planning and Analysis Manager",
    company: "Unilever Bangladesh Limited",
    period: "Aug 2022 - May 2023",
    description: "Leading operational planning and scenario analysis to drive business profitability.",
    responsibilities: [
      "Lead operational planning and scenario analysis",
      "Drive business profitability and financial targets",
      "Enable decision making through financial analysis"
    ],
    achievements: [
      "Transformed the portfolio into a profitable and growing category via analytics",
      "Led design and development of a brand-new forecasting MIS with advanced automation"
    ]
  },
  {
    title: "Manager Forecasting and Planning",
    company: "Unilever Bangladesh Limited",
    period: "Aug 2021 - July 2022",
    description: "End-to-end P&L forecasting and insight generation through performance monitoring.",
    responsibilities: [
      "Lead end-to-end P&L forecasting",
      "Prepare financials for the annual internal planning cycle",
      "Generate insights through performance monitoring"
    ],
    achievements: [
      "Developed annual and multi-year plans from SKU level to category",
      "Enhanced portfolio performance using advanced financial modeling"
    ]
  },
  {
    title: "Manager Central Supply Chain Finance",
    company: "Unilever Bangladesh Limited",
    period: "Jan 2020 - July 2021",
    description: "Procurement, Logistics and Waste Management Finance lead.",
    responsibilities: [
      "Procurement Finance: gross & net material inflation management",
      "Logistic Finance: performance management, analysis, and forecasting",
      "Business waste management lead: root cause analysis and waste avoidance"
    ],
    achievements: [
      "Led over 800 savings projects, delivering the highest savings for 3 consecutive years",
      "Standardized logistics cost analytics and KPIs",
      "Implemented an early warning system for waste control"
    ]
  },
  {
    title: "Manager Procurement Finance",
    company: "Unilever Bangladesh Limited",
    period: "April 2018 - Dec 2019",
    description: "Strategic partner for material cost analysis and margin protection.",
    responsibilities: [
      "Lead material cost analysis and rate forecasting",
      "Drive material savings projects to fuel margins",
      "Ensure Supply Chain Performance Management and KPI targets"
    ],
    achievements: [
      "Secured major localization savings through material initiatives",
      "Implemented a strong governance matrix for Supply Chain performance"
    ]
  },
  {
    title: "Manager Taxation",
    company: "Unilever Bangladesh Limited",
    period: "March 2017 - March 2018",
    description: "Leading Corporate Income Tax, Transfer Pricing, and VAT management.",
    responsibilities: [
      "Manage Corporate Income Tax, Transfer Pricing, and distributor VAT compliance",
      "Lead appeal & ADR procedures and lobby for Finance Act proposals",
      "Strategic Tax and VAT planning"
    ],
    achievements: [
      "Lobbied for AIT rate reduction leading to significant tax savings",
      "Implemented TP documentation and strengthened governance across 200 distributors"
    ]
  },
  {
    title: "Assistant Manager Taxation",
    company: "Unilever Bangladesh Limited",
    period: "Oct 2015 - Feb 2017",
    description: "Tax compliance, SAP implementation, and Global Tax reporting.",
    responsibilities: [
      "WHT, AIT, and Corporate Tax compliance management",
      "Lead SAP Tax implementation and Global Tax reporting",
      "Automate tax challan preparation and reporting processes"
    ],
    achievements: [
      "Developed and implemented automation for tax compliance",
      "Spearheaded SAP system enhancements to align with changing tax laws"
    ]
  },
  {
    title: "Associate Accountant",
    company: "KPMG Bangladesh",
    period: "Nov 2014 - Sep 2015",
    description: "Audit planning, execution, and Tax/Transfer Pricing consultancy.",
    responsibilities: [
      "Lead audit/review engagements for major corporations",
      "Provide corporate/personal Tax and Transfer Price compliance services",
      "Lead due diligence on Income Tax and Indirect Tax"
    ],
    achievements: [
      "Provided consultancy for leading MNCs across various industries",
      "Conducted due diligence for one of the country’s largest M&A transactions"
    ]
  },
  {
    title: "Trainee Accountant",
    company: "KPMG Bangladesh",
    period: "July 2011 - Oct 2014",
    description: "Foundational audit, tax operations, and financial statement preparation.",
    responsibilities: [
      "Prepare and review financial statements",
      "Perform appeal procedures at commissioner and tribunal stages",
      "Deliver accounting services and internal/external audits"
    ],
    achievements: [
      "Delivered accounting and tax services for diverse business sectors",
      "Supported financial integrity for multi-industry clients"
    ]
  }
];
