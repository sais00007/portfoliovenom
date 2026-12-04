export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  industry: string;
  platform: string;
  featured: boolean;
  tagline: string;
  overview: string;
  role: string;
  timeline: string;
  businessProblem: string;
  keyRequirements: string[];
  solution: string;
  technicalContext: string;
  contributions: string[];
  challenges: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  image: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  domain: string;
  responsibilities: string[];
  keyContributions: string[];
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; level: number; tags: string[] }[];
}

export interface CareerNode {
  step: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Dashboard" | "Wireframe" | "Architecture" | "Certificate" | "Process";
  description: string;
  imageUrl: string;
  aspect: "aspect-square" | "aspect-video" | "aspect-[4/3]";
}

export const SAI_PROFILE_IMAGE = "/assets/sai-kumar-chukka-id.jpg";
export const SAI_SOURCE_IMAGE = "/assets/sai-kumar-chukka-id.jpg";

export const personalInfo = {
  name: "Sai Kumar Chukka",
  company: "HiddenBrains InfoTech Pvt. Ltd.",
  experienceYears: "7+ Years",
  joinDate: "January 2, 2019",
  totalProjects: "48",
  primaryTitle: "ASSOCIATE PROJECT MANAGER & BUSINESS ANALYST",
  secondaryTitle: "Business Analysis • Product Thinking • AI • Business Problem Solving",
  tagline: "I DON'T JUST DOCUMENT REQUIREMENTS. I SOLVE BUSINESS PROBLEMS.",
  shortBio: "I bridge business and technology to turn complex problems into practical, deliverable solutions.",
  aboutNarrative: `A business-focused technology professional with 7+ years of experience working across business analysis, product thinking, project coordination, QA, client communication, research and AI-enabled problem solving at HiddenBrains InfoTech Pvt. Ltd.

I work at the intersection of business needs, product thinking and technology. When a project is unclear, delayed or needs someone to bring the moving parts together, I focus on understanding the problem, creating clarity and moving the work forward from discussion to execution.`,
  email: "saikumarchukka.work@gmail.com",
  location: "Hyderabad, India / Remote",
  status: "Available for Senior BA & PM Opportunities",
  socialLinks: {
    linkedin: "https://linkedin.com/in/sai-kumar-chukka",
    github: "https://github.com/saikumarchukka",
    instagram: "https://instagram.com/saikumarchukka",
    email: "mailto:saikumarchukka.work@gmail.com",
    resume: "/resume.pdf"
  },
  heroStats: [
    { label: "EXPERIENCE AT HIDDENBRAINS", value: "7+ YRS", detail: "Joined Jan 2, 2019" },
    { label: "CAREER EVOLUTION", value: "BA → PM", detail: "Cross-Functional Ownership" },
    { label: "QUALITY STANDARD", value: "UAT QA", detail: "End-to-End Release Success" },
  ],
  supportingCapabilities: [
    "Requirement Discovery",
    "Functional Specifications",
    "SRS / FRD",
    "Prototyping",
    "UX/UI Review",
    "User Stories",
    "Acceptance Criteria",
    "Gap Analysis",
    "QA & UAT",
    "Project Coordination",
    "Delivery Management",
    "Research",
    "Process Documentation",
    "Knowledge Management",
    "Technical Analysis",
    "API / Integration Discussions",
    "AI Prompt Engineering",
    "AI Research",
    "ISO / Compliance Documentation"
  ],
  workingPrinciples: [
    {
      title: "PROBLEM BEFORE SOLUTION",
      description: "Understand the actual business problem, constraints, and operational context before proposing a solution."
    },
    {
      title: "AMBIGUITY TO STRUCTURE",
      description: "Ask the right questions early and translate unclear discussions into structured, actionable requirements."
    },
    {
      title: "CROSS-FUNCTIONAL ALIGNMENT",
      description: "Align business stakeholders, UI/UX design, engineering, and QA teams around a shared scope."
    },
    {
      title: "OBJECTIVE-LED VALIDATION",
      description: "Validate delivered workflows and UAT criteria directly against the original business objectives."
    },
    {
      title: "USABLE, MAINTAINABLE OUTCOMES",
      description: "Focus on practical solutions that remain reliable, maintainable, and valuable beyond launch."
    }
  ]
};

export const expertiseData = [
  {
    id: "ba",
    number: "01",
    title: "BUSINESS ANALYSIS",
    subtitle: "Discovery, Requirements & Specifications",
    description: "Requirement discovery, functional specifications, SRS/FRD, user stories, acceptance criteria, gap analysis, and process flow modeling.",
    deliverables: ["SRS / FRD Specs", "User Stories & Criteria", "Gap Analysis Reports", "Process Flow Maps"],
    icon: "FileText"
  },
  {
    id: "prod-discovery",
    number: "02",
    title: "PRODUCT DISCOVERY & THINKING",
    subtitle: "Problem Solving & User Value Mapping",
    description: "Understanding business problems, exploring solutions, defining flows, prototyping, and connecting user needs with product direction.",
    deliverables: ["Product Flow Specs", "Low-Fi Wireframes", "Feature Prioritization", "User Value Maps"],
    icon: "Layout"
  },
  {
    id: "ai-ba",
    number: "03",
    title: "AI-DRIVEN BUSINESS ANALYSIS",
    subtitle: "AI Research & Productivity Acceleration",
    description: "Using Generative AI for research, requirement refinement, documentation, analysis, prompt engineering, process exploration, and BA productivity.",
    deliverables: ["AI Prompt Specs", "Automated Spec Research", "ISO 42001 Controls", "Competitive AI Insights"],
    icon: "Sparkles"
  },
  {
    id: "stakeholder-mgmt",
    number: "04",
    title: "STAKEHOLDER & CLIENT MANAGEMENT",
    subtitle: "Alignment, Communication & Delivery Coordination",
    description: "Client discussions, requirement clarification, stakeholder alignment, transparent communication, and cross-team execution.",
    deliverables: ["Client Status Alignment", "Requirement Sign-Offs", "Dependency Matrices", "Scope Control Specs"],
    icon: "Kanban"
  },
  {
    id: "process-improvement",
    number: "05",
    title: "BUSINESS PROCESS IMPROVEMENT",
    subtitle: "Efficiency, Knowledge & Governance",
    description: "Process analysis, documentation, knowledge management, identifying operational inefficiencies, and improving delivery workflows.",
    deliverables: ["Process Maps", "Knowledge Repositories", "ISO Compliance Audit", "Workflow Optimization"],
    icon: "Cpu"
  }
];

export const projectsData: Project[] = [
  {
    id: "mobility-budget-management",
    number: "01",
    title: "MOBILITY BUDGET MANAGEMENT",
    category: "PRODUCT OWNERSHIP / LONG-TERM DELIVERY",
    industry: "FinTech & Mobility",
    platform: "Web & Mobile",
    featured: true,
    tagline: "Sustained product ownership spanning ~2 years across complex business rules, reporting, and multi-stakeholder delivery.",
    overview: "Provided end-to-end business analysis, project management, QA, client communication, and release support for an enterprise mobility budget platform.",
    role: "BA + PM + QA + Client Communication Lead",
    timeline: "~2 Years (Sustained Product Ownership)",
    businessProblem: "Managing corporate mobility budgets across complex employee tiers required intricate calculation logic, audit tracking, and multi-system reporting.",
    keyRequirements: [
      "Complex corporate mobility budget rules engine",
      "Multi-level approval workflows & financial reporting",
      "Internal and external stakeholder coordination",
      "Ongoing feature enhancements and production support"
    ],
    solution: "Structured zero-ambiguity business rules, led sprint execution, conducted UAT validation, and managed direct client communication across 24 months.",
    technicalContext: "Web & Mobile Cloud Application, REST APIs, Microservices, Security Audit Compliance, Automated Reporting.",
    contributions: [
      "Managed business analysis, project coordination, QA testing, and stakeholder alignment for 2 consecutive years.",
      "Drafted comprehensive functional specs, user stories, and business rule documentation.",
      "Facilitated direct feature discussions with external client leads and internal engineering squads.",
      "Handled post-launch production support, feature triage, and release readiness checks."
    ],
    challenges: "Reconciling changing corporate policy rules while preserving system stability and historical financial reports.",
    outcome: "Successfully maintained long-term product stability, zero critical release regressions, and high client trust over a 2-year lifecycle.",
    metrics: [
      { label: "Product Lifecycle", value: "~2 Years" },
      { label: "Core Scope", value: "End-to-End" },
      { label: "Release Quality", value: "100% UAT" }
    ],
    technologies: ["Jira", "Confluence", "Postman", "BPMN", "Figma", "REST APIs", "SQL"],
    image: "/images/project_fintech.jpg"
  },
  {
    id: "fadeout",
    number: "02",
    title: "FADEOUT",
    category: "END-TO-END OWNERSHIP / BA / PM / QA",
    industry: "Digital Product",
    platform: "Web & Mobile",
    featured: true,
    tagline: "Independent ownership across requirements, QA, development coordination, and client communication.",
    overview: "Took full cross-functional ownership of the project lifecycle, leading requirements discovery, sprint tracking, quality assurance, and direct client updates.",
    role: "BA + PM + QA + Client Coordination",
    timeline: "Multi-Sprint Phase",
    businessProblem: "The project required strict timeline management, frequent change requests, and clear coordination between development and business stakeholders.",
    keyRequirements: [
      "Independent requirement gathering & user story specs",
      "Change request scoping and estimation alignment",
      "Hands-on manual QA testing & defect triage",
      "Direct client status reporting with minimal escalation"
    ],
    solution: "Eliminated communication bottlenecks by acting as the single point of contact across discovery, testing, and client delivery.",
    technicalContext: "Web & Mobile Application Architecture, REST API integrations, Jira sprint boards.",
    contributions: [
      "Authored user stories, functional criteria, and defect test suites.",
      "Coordinated daily developer task execution and defect resolution.",
      "Managed client change requests with clear scope boundaries and priority alignment."
    ],
    challenges: "Balancing incoming change requests with target sprint delivery deadlines.",
    outcome: "Successfully delivered the project with zero major escalations and high client satisfaction.",
    metrics: [
      { label: "Ownership Scope", value: "Full End-to-End" },
      { label: "Escalations", value: "Zero" },
      { label: "Delivery", value: "On-Time" }
    ],
    technologies: ["Jira", "Confluence", "Postman", "Figma", "QA Testing"],
    image: "/images/project_ai.jpg"
  },
  {
    id: "spinecloud-iq",
    number: "03",
    title: "SPINECLOUD IQ",
    category: "AI / PRODUCT / UX / SRS PREPARATION",
    industry: "AI & Enterprise",
    platform: "Web Application",
    featured: true,
    tagline: "Improving UI/UX alignment with HiddenBrains standards and preparing SRS/FRD specifications for two entities.",
    overview: "Supported an existing AI initiative by refining user experience patterns and drafting comprehensive system requirement specifications for multi-entity deployment.",
    role: "BA / Product / UX Coordinator",
    timeline: "Product Discovery Phase",
    businessProblem: "The initial AI platform interface lacked visual alignment with corporate standards, and requirements for two distinct deployment entities were incomplete.",
    keyRequirements: [
      "UI/UX review & alignment with HiddenBrains design standards",
      "SRS / FRD document preparation for 2 separate business entities",
      "AI feature interaction mapping & user flow definition",
      "Data dependency and integration scoping"
    ],
    solution: "Refined wireframe layouts and documented detailed functional requirements for both entities, ensuring seamless engineering handoff.",
    technicalContext: "AI Web Platform, Natural Language Processing, Microservices, Figma UI Specs.",
    contributions: [
      "Drafted formal SRS and FRD documentation covering multi-entity workflows.",
      "Reviewed and aligned UI components with corporate design guidelines.",
      "Mapped AI response states, user overrides, and exception flows."
    ],
    challenges: "Structuring requirement specs that catered to two distinct entity operational workflows simultaneously.",
    outcome: "Delivered complete SRS/FRD documentation and streamlined product design handoff.",
    metrics: [
      { label: "Entities Covered", value: "2 Entities" },
      { label: "Documentation", value: "SRS / FRD" },
      { label: "Design Alignment", value: "100%" }
    ],
    technologies: ["AI Research", "Figma", "SRS / FRD", "Confluence", "Jira"],
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "omzaira",
    number: "04",
    title: "OMZAIRA",
    category: "PROJECT RECOVERY & STABILIZATION",
    industry: "E-Commerce & Web",
    platform: "Web Application",
    featured: true,
    tagline: "Rapid recovery of a delayed project, stabilizing execution and delivery within 1 month.",
    overview: "Joined an ongoing delayed project to diagnose bottlenecks, realign development tasks, stabilize client communication, and return the project to target velocity.",
    role: "Project Recovery Lead & BA",
    timeline: "~1 Month (Recovery Phase)",
    businessProblem: "The project was experiencing schedule drift, communication breakdown, and unclear pending requirement deliverables.",
    keyRequirements: [
      "Rapid requirement audit & backlog cleanup",
      "Developer task re-prioritization & daily progress tracking",
      "Stakeholder communication stabilization",
      "Orderly handback to original project team"
    ],
    solution: "Stepped in to create immediate clarity, resolved pending dependency blockers, and stabilized delivery within approximately 30 days.",
    technicalContext: "Web Application, Cloud Backend, Agile Task Boards.",
    contributions: [
      "Diagnosed execution bottlenecks and re-structured the pending release backlog.",
      "Led daily developer syncs to remove technical and requirement ambiguities.",
      "Restored client confidence through transparent weekly progress milestones."
    ],
    challenges: "Gaining rapid context over a complex delayed codebase in less than a week.",
    outcome: "Brought project back on schedule within 1 month and smoothly handed it back to the primary BA.",
    metrics: [
      { label: "Recovery Time", value: "~1 Month" },
      { label: "Backlog Stabilized", value: "100%" },
      { label: "Client Trust", value: "Restored" }
    ],
    technologies: ["Jira", "Agile Recovery", "Stakeholder Alignment", "BPMN"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "moodful",
    number: "05",
    title: "MOODFUL",
    category: "CROSS-FUNCTIONAL DELIVERY / PM TRANSITIONS",
    industry: "Consumer Wellness",
    platform: "Web & Mobile",
    featured: false,
    tagline: "Sustained involvement through multiple PM transitions, expanding scope across BA, QA, and delivery.",
    overview: "Maintained continuity on a long-running project across multiple PM transitions and client challenges, expanding involvement to drive the project toward go-live.",
    role: "BA + QA + PM + Delivery Support",
    timeline: "Multi-Phase Project",
    businessProblem: "Leadership transitions and evolving client expectations created project risk and requirement fragmentation.",
    keyRequirements: [
      "Cross-functional continuity across project manager transitions",
      "Requirement gap identification & user story refinement",
      "Hands-on QA validation & production release checklist",
      "Client relationship management & requirement stabilization"
    ],
    solution: "Served as the primary anchor for project knowledge, stepping up to manage PM, BA, and QA duties to ensure project completion.",
    technicalContext: "Consumer Web & Mobile Application, REST APIs.",
    contributions: [
      "Provided stable project leadership through multiple PM changes.",
      "Executed end-to-end testing and defect tracking in Jira.",
      "Guided client through final acceptance criteria and launch preparation."
    ],
    challenges: "Preserving team momentum and historical requirement context during leadership handovers.",
    outcome: "Successfully navigated complex client dynamics and moved the application toward production go-live.",
    metrics: [
      { label: "Role Scope", value: "BA + QA + PM" },
      { label: "Project Anchor", value: "Sustained" },
      { label: "Release Status", value: "Go-Live Ready" }
    ],
    technologies: ["Jira", "Confluence", "Postman", "QA Test Suites"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "abs-asian-bulk-sacks",
    number: "06",
    title: "ABS / ASIAN BULK SACKS",
    category: "DISCOVERY & SOLUTION DEFINITION",
    industry: "Manufacturing & ERP",
    platform: "Enterprise Systems",
    featured: false,
    tagline: "Discovery phase analysis mapping complex industrial business and system landscape flows.",
    overview: "Joined during the initial discovery phase to analyze the client's manufacturing business operations, system landscape, and functional flows for future build phases.",
    role: "Discovery BA & Business Analyst",
    timeline: "Discovery Phase",
    businessProblem: "Industrial manufacturing workflows and bulk packaging order specifications were unmapped and unstructured.",
    keyRequirements: [
      "Business domain & operational workflow discovery",
      "Existing system landscape gap analysis",
      "Process flow definition for subsequent build phases",
      "Requirement documentation & scope structuring"
    ],
    solution: "Mapped core business processes and defined clear functional requirements to guide subsequent software development phases.",
    technicalContext: "Enterprise ERP & Order Management Systems, Process Flow Modeling.",
    contributions: [
      "Conducted stakeholder discovery sessions to document business rules.",
      "Created BPMN process maps covering order intake, manufacturing, and shipping.",
      "Delivered clear requirement specs for engineering scoping."
    ],
    challenges: "Translating traditional industrial manufacturing terminology into technical software requirements.",
    outcome: "Provided a structured roadmap and clear functional specifications for engineering execution.",
    metrics: [
      { label: "Phase", value: "Discovery & BA" },
      { label: "Process Maps", value: "Completed" },
      { label: "Scope Clarity", value: "High" }
    ],
    technologies: ["BPMN", "Business Analysis", "Visio", "SRS"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "hogan",
    number: "07",
    title: "HOGAN",
    category: "OWNERSHIP UNDER PRESSURE / RISK MANAGEMENT",
    industry: "Enterprise Portal",
    platform: "Web Application",
    featured: false,
    tagline: "Rapid transition ownership stabilizing requirements during PM and BA departures.",
    overview: "Stepped up to take project ownership during a last-minute transition when the PM became unavailable and the primary BA departed.",
    role: "Transition PM / Lead BA",
    timeline: "Transition & Change Request Phase",
    businessProblem: "Simultaneous PM and BA availability loss threatened ongoing change request estimations and client delivery milestones.",
    keyRequirements: [
      "Emergency project handover & requirement stabilization",
      "Change request scoping and developer estimation alignment",
      "Client communication continuity",
      "Risk assessment & delivery tracking"
    ],
    solution: "Assumed immediate project control, stabilized requirements, and facilitated accurate change request estimations with developers.",
    technicalContext: "Web Portal, REST API integrations, Change Control Frameworks.",
    contributions: [
      "Reviewed pending change requests and clarified ambiguous requirements.",
      "Aligned developers on revised task estimates and delivery timelines.",
      "Maintained seamless client updates without missing milestone deadlines."
    ],
    challenges: "Assuming full project accountability with zero ramp-up transition window.",
    outcome: "Prevented project disruption and successfully delivered change request estimations.",
    metrics: [
      { label: "Transition Time", value: "< 48 Hours" },
      { label: "Project Disruption", value: "Zero" },
      { label: "Estimations", value: "Aligned" }
    ],
    technologies: ["Jira", "Change Control", "Risk Management", "Client Communication"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "myrix",
    number: "08",
    title: "MYRIX",
    category: "GO-LIVE OWNERSHIP / RELEASE MANAGEMENT",
    industry: "Digital Product",
    platform: "Web & Mobile",
    featured: false,
    tagline: "Delivery ownership near Phase 1 go-live, coordinating BA, PM, QA, and client dependencies.",
    overview: "Assumed ownership close to the Phase 1 go-live stage when original team availability was constrained, driving final deliverables to launch.",
    role: "Release Delivery Lead & BA",
    timeline: "Go-Live Phase 1",
    businessProblem: "Phase 1 go-live was approaching with uncoordinated QA checks and pending client dependencies.",
    keyRequirements: [
      "Phase 1 go-live readiness coordination",
      "Final UAT defect triage & resolution mapping",
      "Client dependency tracking & sign-off management",
      "Cross-functional alignment across BA, PM, and QA"
    ],
    solution: "Focused on execution velocity, resolved pending blockers, and coordinated final release tasks through production deployment.",
    technicalContext: "Web & Mobile App Infrastructure, Release Management Pipelines.",
    contributions: [
      "Organized final release readiness checklists and UAT reviews.",
      "Coordinated bug triage with QA and engineering leads.",
      "Managed client sign-off dependencies to ensure on-time launch."
    ],
    challenges: "Clearing final launch blockers under tight go-live schedule constraints.",
    outcome: "Successfully launched Phase 1 with verified stability and client sign-off.",
    metrics: [
      { label: "Phase 1 Launch", value: "Successful" },
      { label: "QA Sign-off", value: "Completed" },
      { label: "Client Dependencies", value: "Resolved" }
    ],
    technologies: ["Jira", "Release Management", "Postman", "Confluence"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop"
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-current",
    company: "HiddenBrains InfoTech Pvt. Ltd.",
    role: "Associate Project Manager & Business Analyst",
    period: "CURRENT ROLE (7+ YEARS AT HIDDENBRAINS)",
    location: "Hyderabad, India / Remote",
    domain: "Broader Business, Product, QA & AI Responsibility",
    responsibilities: [
      "Lead business analysis, requirements discovery, functional specifications (SRS/FRD), and product scoping across enterprise initiatives.",
      "Manage project coordination, sprint execution, dependency tracking, risk registers, and cross-functional team alignment.",
      "Conduct end-to-end quality assurance (QA) test plan design, UAT sign-off cycles, and defect severity triage with stakeholders.",
      "Apply AI-enabled business analysis workflows, using Generative AI for requirement refinement, prompt engineering, and ISO/IEC 42001 AI governance documentation.",
      "Bridge executive stakeholders, business users, UI/UX designers, engineering squads, and QA leads."
    ],
    keyContributions: [
      "Demonstrated 7+ years of continuous growth at HiddenBrains InfoTech, advancing from core BA tasks into cross-functional project ownership.",
      "Supported initiatives spanning FinTech, Mobility, Logistics, Healthcare, E-Commerce, and Enterprise Systems.",
      "Stepped up to lead project recovery (Omzaira) and rapid leadership transitions (Hogan, Moodful, Myrix) to safeguard launch deadlines."
    ],
    highlights: ["7+ Years at HiddenBrains", "Cross-Functional Ownership", "AI-Enabled BA Workflows", "ISO 42001 Documentation"]
  },
  {
    id: "exp-growth",
    company: "HiddenBrains InfoTech Pvt. Ltd.",
    role: "Business Analyst & Project Coordinator",
    period: "GROWTH PHASE",
    location: "Hyderabad, India",
    domain: "Cross-Functional Expansion (BA + QA + PM)",
    responsibilities: [
      "Expanded core responsibilities from business analysis into project management, QA testing, and direct client communication.",
      "Authored detailed user stories with Gherkin acceptance criteria, process maps (BPMN), and wireframe prototypes.",
      "Facilitated daily developer standups, backlog grooming, and sprint status reports for client leads."
    ],
    keyContributions: [
      "Sustained 2-year product ownership for Mobility Budget Management platform.",
      "Handled independent project delivery for Fadeout across requirements, QA, and client coordination."
    ],
    highlights: ["Sustained Product Ownership", "Client Communication", "QA Execution", "Agile Governance"]
  },
  {
    id: "exp-start",
    company: "HiddenBrains InfoTech Pvt. Ltd.",
    role: "Business Analyst",
    period: "STARTED JAN 2, 2019",
    location: "Hyderabad, India",
    domain: "Requirement Engineering & Discovery",
    responsibilities: [
      "Joined HiddenBrains InfoTech on January 2, 2019 as a Business Analyst.",
      "Conducted requirement discovery sessions, authored initial SRS/FRD documentation, and mapped user flows.",
      "Supported senior project leads with backlog organization, Figma UI reviews, and client meeting notes."
    ],
    keyContributions: [
      "Established core foundation in requirement engineering, stakeholder communication, and software development lifecycle (SDLC) processes."
    ],
    highlights: ["Requirement Discovery", "SRS / FRD Drafting", "Figma UI Review", "SDLC Foundation"]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "SYSTEMS & INTEGRATION",
    description: "Understanding system communication, REST APIs, and application workflows to collaborate effectively with engineering teams.",
    skills: [
      { name: "APIs & Integration Discussions", level: 88, tags: ["REST APIs", "JSON"] },
      { name: "Third-Party System Integrations", level: 86, tags: ["Postman", "Webhooks"] },
      { name: "Application Workflows & Flows", level: 92, tags: ["BPMN", "Visio"] },
      { name: "System Architecture Communication", level: 85, tags: ["Microservices", "Specs"] }
    ]
  },
  {
    category: "DATA & DATABASES",
    description: "Working fluently with database concepts, data relationships, and reporting pipelines for informed business decisions.",
    skills: [
      { name: "Database Concepts & Modeling", level: 84, tags: ["SQL", "Schemas"] },
      { name: "Data Relationships & Mapping", level: 88, tags: ["Data Flows", "Validation"] },
      { name: "Business Rules & Data Flows", level: 92, tags: ["FRD", "Logic"] },
      { name: "Reporting & Analytics", level: 88, tags: ["Excel", "Power BI"] }
    ]
  },
  {
    category: "CLOUD & INFRASTRUCTURE",
    description: "Operational familiarity with cloud environments, hosting concepts, and release readiness alongside DevOps & tech leads.",
    skills: [
      { name: "Cloud Platform Familiarity", level: 82, tags: ["AWS", "Azure", "Firebase"] },
      { name: "Deployment & Release Concepts", level: 86, tags: ["Cutover", "Go-Live"] },
      { name: "Hosting & Infrastructure Awareness", level: 80, tags: ["Web", "Mobile"] },
      { name: "Monitoring & Operational Support", level: 84, tags: ["Production Support"] }
    ]
  },
  {
    category: "DELIVERY & METHODOLOGY",
    description: "Structured Agile and Scrum delivery coordination from discovery and sprint planning through UAT sign-off.",
    skills: [
      { name: "Agile & Scrum Execution", level: 94, tags: ["Agile", "Scrum"] },
      { name: "Sprint Planning & Backlog Tracking", level: 94, tags: ["Jira", "Trello"] },
      { name: "Requirement Lifecycle (SRS / FRD)", level: 95, tags: ["Confluence", "User Stories"] },
      { name: "UAT Coordination & Defect Triage", level: 92, tags: ["QA", "Sign-Off"] }
    ]
  }
];

export const careerJourneyNodes: CareerNode[] = [
  {
    step: "01",
    title: "DISCOVER",
    description: "Understand business context, discover root problems, and map stakeholder needs before jumping into solutions.",
    icon: "Compass",
    deliverables: ["Problem Statement", "Stakeholder Map", "Initial Discovery"]
  },
  {
    step: "02",
    title: "BRING CLARITY",
    description: "Ask the right questions, identify gaps, and convert ambiguity into crisp requirement specifications (SRS/FRD).",
    icon: "Search",
    deliverables: ["SRS / FRD Specs", "Gap Analysis", "Business Rules"]
  },
  {
    step: "03",
    title: "DESIGN FLOWS",
    description: "Partner with UI/UX designers and tech leads to map user flows, low-fi wireframes, and API integrations.",
    icon: "Layout",
    deliverables: ["Figma Wireframes", "BPMN Process Maps", "User Stories"]
  },
  {
    step: "04",
    title: "CONNECT TEAMS",
    description: "Bridge executive stakeholders, product leads, developers, and QA teams through daily standups and clear scope boundaries.",
    icon: "Code2",
    deliverables: ["Sprint Backlog", "Dependency Matrix", "Scope Controls"]
  },
  {
    step: "05",
    title: "VALIDATE & TEST",
    description: "Design UAT test suites, execute manual QA validation, and triage defect severity matrices for launch readiness.",
    icon: "ShieldCheck",
    deliverables: ["UAT Test Suites", "Defect Matrix", "Sign-Off Criteria"]
  },
  {
    step: "06",
    title: "DRIVE DELIVERY",
    description: "Take ownership when projects are delayed or in transition, guiding execution through go-live deployment.",
    icon: "Rocket",
    deliverables: ["Release Notes", "Cutover Plan", "Go-Live Audit"]
  },
  {
    step: "07",
    title: "AI ACCELERATION",
    description: "Leverage AI tools for requirement refinement, prompt engineering, competitive research, and ISO 42001 governance.",
    icon: "TrendingUp",
    deliverables: ["AI Prompt Specs", "ISO 42001 AIMS", "Process Improvements"]
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Mobility Budget Management Rules Engine",
    category: "Process",
    description: "Sustained ~2-year product ownership functional workflow and rule documentation.",
    imageUrl: "/images/project_fintech.jpg",
    aspect: "aspect-video"
  },
  {
    id: "g2",
    title: "SpineCloud IQ AI Interface & SRS Specs",
    category: "Wireframe",
    description: "AI UI review alignment and multi-entity SRS/FRD documentation.",
    imageUrl: "/images/project_ai.jpg",
    aspect: "aspect-[4/3]"
  },
  {
    id: "g3",
    title: "Fadeout End-to-End BA/QA Ownership Map",
    category: "Dashboard",
    description: "Independent cross-functional task tracking and client change request flow.",
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop",
    aspect: "aspect-square"
  },
  {
    id: "g4",
    title: "Omzaira 1-Month Project Recovery Architecture",
    category: "Architecture",
    description: "Rapid bottleneck diagnosis and task re-prioritization sprint framework.",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
    aspect: "aspect-video"
  },
  {
    id: "g5",
    title: "ISO/IEC 42001 AI Management System (AIMS)",
    category: "Certificate",
    description: "AI governance control documentation and process research framework.",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
    aspect: "aspect-square"
  },
  {
    id: "g6",
    title: "ABS Manufacturing Discovery Flow",
    category: "Process",
    description: "Industrial bulk packaging order intake and system landscape mapping.",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    aspect: "aspect-[4/3]"
  }
];

/**
 * Returns deduplicated project records keyed by normalized id/title so
 * duplicate entries are never counted twice.
 */
export function getUniqueProjects(records: Project[] = projectsData): Project[] {
  const seen = new Map<string, Project>();
  for (const project of records) {
    const key = (project.id || project.title).trim().toLowerCase();
    if (key && !seen.has(key)) {
      seen.set(key, project);
    }
  }
  return Array.from(seen.values());
}

export function getProjectCount(records: Project[] = projectsData): number {
  return getUniqueProjects(records).length;
}
