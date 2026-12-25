export type ArchiveCategoryFilter =
  | "All Projects"
  | "SaaS & Enterprise"
  | "E-commerce & Marketplaces"
  | "Mobile Applications"
  | "AI & Automation"
  | "Business Solutions";

export type EngagementStatus =
  | "Ongoing"
  | "Phase 1 Delivered"
  | "Delivered"
  | "Discovery-Only"
  | "Did Not Proceed to Development"
  | "Pending Verification";

export type ImageClassification =
  | "Actual Product Screenshot"
  | "Approved Project Photograph"
  | "Illustrative Workflow Diagram"
  | "Illustrative Placeholder";

export type VerificationStatus = "verified" | "pending_verification";

export const ARCHIVE_CATEGORY_FILTERS: ArchiveCategoryFilter[] = [
  "All Projects",
  "SaaS & Enterprise",
  "E-commerce & Marketplaces",
  "Mobile Applications",
  "AI & Automation",
  "Business Solutions",
];

export interface Project {
  id: string;
  number: string;
  title: string;
  publicAlias?: string;
  category: string;
  categories?: Exclude<ArchiveCategoryFilter, "All Projects">[];
  industry: string;
  platform: string;
  featured: boolean;
  publishable?: boolean;
  verificationStatus?: VerificationStatus;
  engagementStatus?: EngagementStatus;
  tagline: string;
  overview: string;
  role: string;
  timeline: string;
  ownershipBoundary?: string;
  businessProblem: string;
  keyRequirements: string[];
  baResponsibilities?: string[];
  pmCoordinationResponsibilities?: string[];
  functionalWorkflows?: string[];
  solution: string;
  technicalContext: string;
  contributions: string[];
  challenges: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  image: string;
  imageClassification?: ImageClassification;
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
  skills: { name: string; tags: string[] }[];
}

export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface LifecycleStage {
  step: string;
  title: string;
  description: string;
  detail: string;
  activities: string[];
}

export interface LeadershipCapability {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: string;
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
  experienceYears: "8 Years",
  totalProjects: "50+ Projects",
  primaryTitle: "SENIOR BUSINESS ANALYST",
  secondaryTitle: "Business Analysis | Product Thinking | Project Delivery",
  headline: "Bridging Business Analysis, Product Thinking & Project Delivery.",
  tagline: "I DON'T JUST DOCUMENT REQUIREMENTS. I SOLVE BUSINESS PROBLEMS.",
  shortBio:
    "An experienced Business Analyst with 8 years of experience translating business needs into functional solutions, shaping product requirements and coordinating cross-functional teams to move digital products from discovery to delivery.",
  aboutHeading: "Beyond Requirements. Driving Products Forward.",
  aboutParagraphs: [
    "Over 8 years of professional experience, I have worked across digital product development, helping translate business challenges into structured requirements and functional solutions.",
    "My responsibilities have grown beyond traditional Business Analysis. Alongside requirement discovery, documentation and workflow definition, I have taken on broader responsibilities in project planning, delivery coordination, client communication and stakeholder collaboration.",
    "Over the last 3 to 4 years, I have regularly handled these broader responsibilities alongside my core BA work, coordinating cross-functional teams and helping projects move forward through different stages of delivery.",
    "I have also contributed to improving internal BA practices, standardising documentation approaches and mentoring junior Business Analysts.",
    "My approach is centred on understanding the business problem, defining the right solution, aligning people and ensuring that the intended product behaviour is clearly communicated to the development team.",
  ],
  aboutNarrative: `Over 8 years of professional experience, I have worked across digital product development, helping translate business challenges into structured requirements and functional solutions.

My responsibilities have grown beyond traditional Business Analysis. Alongside requirement discovery, documentation and workflow definition, I have taken on broader responsibilities in project planning, delivery coordination, client communication and stakeholder collaboration.`,
  email: "saikumar009.sk87@gmail.com",
  location: "Remote / Global Collaboration",
  status: "Open to Senior Business Analyst & Product Delivery Opportunities",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/skc07/",
    github: "https://github.com/saikumarchukka",
    instagram: "https://instagram.com/saikumarchukka",
    email: "mailto:saikumar009.sk87@gmail.com",
    resume: ""
  },
  heroStats: [
    { label: "YEARS EXPERIENCE", value: "8 YRS", detail: "Business Analysis & Delivery" },
    { label: "PROJECTS IN PORTFOLIO", value: "50+", detail: "Multi-Domain Archive" },
    { label: "BUSINESS ANALYSIS & PROJECT DELIVERY", value: "BA + PM", detail: "3–4 Yrs Broader Coordination" },
  ],
  aboutCapabilities: [
    {
      title: "Business Analysis",
      description: "Requirement discovery, BRD/FRD specifications, user stories, business rules, and workflow mapping.",
    },
    {
      title: "Project Delivery",
      description: "Milestone planning, task prioritisation, dependency tracking, and cross-functional coordination.",
    },
    {
      title: "Stakeholder Collaboration",
      description: "Client communication, scope clarification, expectation alignment, and feedback discussions.",
    },
    {
      title: "Mentoring & Practice Development",
      description: "Mentoring ~10–15 junior BAs, reviewing documentation, and standardising BA templates and guidelines.",
    },
  ],
  approvedTools: [
    "Jira",
    "JetBrains Space",
    "Trello",
    "Basecamp",
    "Zoho",
    "Google Sheets",
    "Internal project management tools",
  ],
  supportingCapabilities: [
    "Requirement Discovery",
    "BRD / FRD Specifications",
    "User Stories & Acceptance Criteria",
    "Business Workflows",
    "Wireframes & Prototypes",
    "Scope & Priority Alignment",
    "Milestone & Dependency Tracking",
    "QA & UAT Coordination",
    "Stakeholder Communication",
    "Project Recovery Support",
    "BA Mentoring",
    "Practice & Template Governance",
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

export const expertiseData: ExpertiseItem[] = [
  {
    id: "ba-discovery",
    number: "01",
    title: "BUSINESS ANALYSIS & PRODUCT DISCOVERY",
    subtitle: "Requirements, Workflows & Functional Design",
    description: "Translating business needs into structured functional requirements, clear workflows, and interactive prototypes.",
    deliverables: [
      "Requirements gathering and analysis",
      "BRD, FRD and user-story preparation",
      "Business workflows and business rules",
      "Scope clarification and requirement validation",
      "Wireframes and clickable prototypes",
    ],
    icon: "FileText",
  },
  {
    id: "project-delivery",
    number: "02",
    title: "PROJECT & DELIVERY MANAGEMENT",
    subtitle: "Planning, Tracking & Cross-Functional Coordination",
    description: "Supporting predictable project progress through milestone planning, prioritisation, and coordination across engineering and QA.",
    deliverables: [
      "Project and milestone planning",
      "Task prioritisation and progress tracking",
      "Cross-functional delivery coordination",
      "Risk and dependency tracking",
      "Development and QA coordination",
    ],
    icon: "Kanban",
  },
  {
    id: "stakeholder-mgmt",
    number: "03",
    title: "CLIENT & STAKEHOLDER MANAGEMENT",
    subtitle: "Communication, Scope & Expectations",
    description: "Maintaining transparent alignment between business stakeholders and delivery teams across scope, priorities, and feedback.",
    deliverables: [
      "Client communication and clarification",
      "Requirement and expectation management",
      "Scope and priority discussions",
      "Feedback and change discussions",
      "Progress communication",
    ],
    icon: "MessageSquare",
  },
  {
    id: "project-recovery",
    number: "04",
    title: "PROJECT RECOVERY & DELIVERY OPTIMISATION",
    subtitle: "Bottlenecks, Reprioritisation & Alignment",
    description: "Helping stabilise delayed or complex engagements by surfacing workflow gaps, reprioritising tasks, and improving team coordination.",
    deliverables: [
      "Identifying delivery bottlenecks",
      "Analysing internal workflow gaps",
      "Reprioritising development tasks",
      "Improving team coordination",
      "Supporting revised delivery planning",
    ],
    icon: "Compass",
  },
  {
    id: "mentoring-leadership",
    number: "05",
    title: "TEAM MENTORING & FUNCTIONAL LEADERSHIP",
    subtitle: "Guidance, Reviews & Knowledge Sharing",
    description: "Mentoring approximately 10 to 15 junior Business Analysts through documentation reviews, functional clarification, and peer learning.",
    deliverables: [
      "Mentoring junior Business Analysts",
      "Reviewing requirements and documentation",
      "Providing functional guidance",
      "Knowledge-sharing sessions",
      "Supporting requirement quality",
    ],
    icon: "Users",
  },
  {
    id: "practice-governance",
    number: "06",
    title: "BA PRACTICE & PROCESS GOVERNANCE",
    subtitle: "Templates, Standards & Quality Improvement",
    description: "Strengthening internal BA consistency through standardised templates, review guidelines, and continuous process improvements.",
    deliverables: [
      "Standardising BRD, FRD and user-story templates",
      "Documentation and review guidelines",
      "Requirement quality improvements",
      "Internal BA process improvements",
      "Knowledge-sharing and practice development",
    ],
    icon: "ShieldCheck",
  },
];

export const howIWorkStages: LifecycleStage[] = [
  {
    step: "01",
    title: "DISCOVER",
    description: "Understand the business context, objectives, stakeholders and actual problem.",
    detail: "Align with stakeholders early to uncover operational constraints, business goals, and the root problem before defining solutions.",
    activities: [
      "Discovery discussions",
      "Stakeholder meetings",
      "Requirement gathering",
      "Business problem analysis",
    ],
  },
  {
    step: "02",
    title: "DEFINE",
    description: "Translate the discovered needs into structured functional requirements.",
    detail: "Convert ambiguity into clear functional documentation, workflows, acceptance criteria, and clickable prototypes.",
    activities: [
      "BRD and FRD preparation",
      "User stories and acceptance criteria",
      "Business workflows",
      "Wireframes and clickable prototypes",
    ],
  },
  {
    step: "03",
    title: "PLAN",
    description: "Establish priorities, scope, responsibilities and delivery milestones.",
    detail: "Break scope into actionable work items, align estimates with technical teams, and map dependencies and milestones.",
    activities: [
      "Scope breakdown",
      "Estimation discussions",
      "Task planning",
      "Milestone and dependency tracking",
    ],
  },
  {
    step: "04",
    title: "EXECUTE",
    description: "Coordinate the implementation process and maintain alignment between business and technical teams.",
    detail: "Support ongoing build cycles with daily functional clarifications, progress tracking, feedback handling, and blocker follow-up.",
    activities: [
      "Cross-functional coordination",
      "Requirement clarification",
      "Progress tracking",
      "Feedback and change discussions",
      "Issue and dependency follow-up",
    ],
  },
  {
    step: "05",
    title: "DELIVER",
    description: "Validate the intended functionality and coordinate delivery readiness.",
    detail: "Coordinate UAT validation, issue tracking, stakeholder feedback sign-off, release readiness, and structured handover.",
    activities: [
      "UAT coordination",
      "Issue tracking",
      "Feedback validation",
      "Release coordination",
      "Handover support",
    ],
  },
];

export const howIWorkAdaptiveNote =
  "The working approach adapts to each project's scope, complexity, delivery model and stakeholder requirements. Not every engagement follows an identical process.";

export const leadershipCapabilities: LeadershipCapability[] = [
  {
    step: "01",
    title: "CROSS-FUNCTIONAL DELIVERY COORDINATION",
    subtitle: "6–8 CONCURRENT PROJECTS AT PEAK",
    description:
      "Coordinated approximately 6 to 8 concurrent projects at peak, working with cross-functional teams of approximately 5 to 6 members per project.",
    highlights: [
      "Day-to-day coordination across BA, UI/UX, development, and QA contributors",
      "Milestone, sprint, and dependency tracking without formal line authority",
      "Early resolution of functional gaps and cross-team handoff blockers",
    ],
    icon: "Users",
  },
  {
    step: "02",
    title: "CLIENT & STAKEHOLDER COLLABORATION",
    subtitle: "SCOPE, CLARITY & FEEDBACK",
    description:
      "Handled client discussions, requirement clarification, progress communication, feedback and scope discussions in selected engagements.",
    highlights: [
      "Structured requirement discovery and expectation alignment with stakeholders",
      "Clear communication of trade-offs, scope changes, and delivery status",
      "Coordinating feedback cycles and validation checkpoints",
    ],
    icon: "MessageSquare",
  },
  {
    step: "03",
    title: "BA MENTORING & FUNCTIONAL GUIDANCE",
    subtitle: "~10–15 JUNIOR BAS MENTORED",
    description:
      "Mentored approximately 10 to 15 junior Business Analysts, supporting documentation reviews, functional clarification and knowledge sharing.",
    highlights: [
      "Reviewing BRDs, FRDs, user stories, and workflow documentation for clarity",
      "Guiding junior BAs through client communication and edge-case analysis",
      "Supporting internal knowledge sharing and standard template adoption",
    ],
    icon: "ClipboardCheck",
  },
  {
    step: "04",
    title: "DELIVERY IMPROVEMENT & PROJECT RECOVERY",
    subtitle: "BOTTLENECK DIAGNOSIS & REALIGNMENT",
    description:
      "Supported delayed projects by identifying bottlenecks, improving internal coordination, reprioritising development tasks and discussing revised delivery plans with management.",
    highlights: [
      "Auditing pending scope and clarifying ambiguous functional requirements",
      "Reprioritising development and QA queues to restore steady execution",
      "Partnering with management on realistic, revised delivery plans",
    ],
    icon: "Workflow",
  },
];

export const projectsData: Project[] = [
  {
    id: "mobility-budget-management",
    number: "01",
    title: "MOBILITY BUDGET MANAGEMENT (MBM)",
    category: "SAAS & ENTERPRISE / MULTI-PLATFORM COORDINATION",
    categories: ["SaaS & Enterprise", "Mobile Applications"],
    industry: "Mobility & Sustainability",
    platform: "Multi-Tenant SaaS PWA (Web, Android, iOS)",
    featured: true,
    publishable: true,
    verificationStatus: "verified",
    engagementStatus: "Ongoing",
    tagline:
      "Multi-tenant mobility management and sustainability SaaS PWA across ~2.5 years, with broader BA and PM coordination in the final 1.5 years.",
    overview:
      "Long-term ongoing engagement of approximately 2.5 years on a multi-tenant mobility management and sustainability SaaS Progressive Web Application. Handled Business Analysis throughout, and expanded into broader BA and Project Manager coordination responsibilities during the final 1.5 years across web, Android, and iOS delivery teams.",
    role: "Business Analyst & Delivery Coordination (Broader BA + PM Scope in Final 1.5 Yrs)",
    timeline: "~2.5 Years Overall (Final 1.5 Yrs Broader BA + PM Scope)",
    ownershipBoundary:
      "Functional requirements, client communication, and delivery coordination across Web, Android, and iOS teams. Does not imply technical architecture ownership or independent QA execution.",
    businessProblem:
      "Supporting multi-tenant corporate mobility budgets and sustainability workflows required consistent functional specifications, cross-platform parity across web, Android, and iOS teams, and structured ongoing client alignment.",
    keyRequirements: [
      "Multi-tenant mobility budget and sustainability functional scope",
      "Cross-platform functional alignment across Web, Android, and iOS teams",
      "Client communication, requirement clarification, and scope discussions",
      "Delivery coordination, QA coordination, and stakeholder alignment"
    ],
    baResponsibilities: [
      "Gathered and clarified functional requirements across multi-tenant mobility and sustainability modules.",
      "Maintained functional specifications, user stories, and business-rule documentation.",
      "Managed ongoing client communication and requirement clarification discussions."
    ],
    pmCoordinationResponsibilities: [
      "Handled broader BA and PM coordination responsibilities during the final 1.5 years of the ~2.5-year engagement.",
      "Coordinated feature delivery across Web, Android, and iOS engineering teams.",
      "Supported sprint/milestone tracking, QA coordination, and cross-functional stakeholder alignment."
    ],
    functionalWorkflows: [
      "Multi-tenant corporate mobility budget rules and employee-tier workflows",
      "Sustainability tracking and reporting requirement flows",
      "Cross-platform parity reviews across Web PWA, Android, and iOS builds",
      "Ongoing enhancement prioritisation and UAT coordination cycles"
    ],
    solution:
      "Maintained clear functional specifications, separated BA discovery from cross-platform delivery coordination, and kept Web, Android, and iOS tracks aligned with client priorities.",
    technicalContext:
      "Multi-Tenant SaaS Progressive Web Application (PWA) with coordinated Web, Android, and iOS delivery tracks.",
    contributions: [
      "Managed client communication and functional requirements across an ~2.5-year ongoing engagement.",
      "Handled broader BA and PM coordination responsibilities during the final 1.5 years.",
      "Coordinated delivery alignment across Web, Android, and iOS teams.",
      "Supported delivery coordination, QA coordination, and stakeholder alignment."
    ],
    challenges:
      "Balancing evolving multi-tenant client requirements while keeping parallel Web, Android, and iOS delivery teams aligned without scope drift.",
    outcome:
      "Ongoing multi-tenant SaaS PWA engagement with sustained functional clarity and coordinated Web, Android, and iOS delivery.",
    metrics: [
      { label: "Overall Engagement", value: "~2.5 Years" },
      { label: "Broader BA + PM Scope", value: "Final 1.5 Yrs" },
      { label: "Coordinated Teams", value: "Web • Android • iOS" }
    ],
    technologies: ["SaaS PWA", "Web", "Android", "iOS", "Jira"],
    image: "/images/project_fintech.jpg",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "abs-asian-bulk-sacks",
    number: "02",
    title: "ASIA BULK SACKS (ABS)",
    category: "AI & AUTOMATION / BUSINESS SOLUTIONS",
    categories: ["AI & Automation", "Business Solutions"],
    industry: "Manufacturing & Industrial Operations",
    platform: "AI-Powered Middleware",
    featured: true,
    publishable: true,
    verificationStatus: "verified",
    engagementStatus: "Phase 1 Delivered",
    tagline:
      "~7-month engagement covering discovery, POC, and Phase 1 delivery of AI-powered middleware for quotation enquiry processing.",
    overview:
      "Approximately 7-month engagement spanning business discovery, Proof of Concept (POC), and Phase 1 development of an AI-powered middleware solution for quotation enquiry processing. Phase 1 has been delivered.",
    role: "Business Analyst (Discovery, Prototyping & Phase 1 Functional Coordination)",
    timeline: "~7 Months (Discovery, POC & Phase 1 Delivered)",
    ownershipBoundary:
      "Business discovery, functional documentation, clickable prototypes, and Phase 1 functional coordination. Does not claim technical architecture or engineering implementation ownership.",
    businessProblem:
      "Quotation enquiries arrived in varied email bodies and attachments, requiring manual interpretation, extraction, validation against business rules, and standardisation before downstream quoting.",
    keyRequirements: [
      "Business discovery for AI-powered quotation enquiry middleware",
      "Email and attachment processing workflow definition",
      "OCR and AI-assisted data extraction functional rules",
      "Business-rule validation, standardisation, and clickable prototypes"
    ],
    baResponsibilities: [
      "Conducted business discovery and mapped end-to-end quotation enquiry workflows.",
      "Documented functional specifications for email/attachment intake, OCR/AI extraction, and business-rule validation.",
      "Prepared clickable prototypes to align stakeholder expectations ahead of build."
    ],
    pmCoordinationResponsibilities: [
      "Coordinated POC validation reviews and stakeholder sign-offs.",
      "Supported Phase 1 functional delivery coordination with engineering contributors."
    ],
    functionalWorkflows: [
      "Inbound email and multi-format attachment processing",
      "OCR and AI-assisted data extraction from enquiry documents",
      "Business-rule validation and field standardisation checks",
      "Structured quotation output and Phase 1 handover"
    ],
    solution:
      "Structured the end-to-end enquiry processing rules into functional documentation and clickable prototypes, guiding POC validation through Phase 1 delivery.",
    technicalContext:
      "AI-powered middleware workflows involving email/attachment processing, OCR and AI extraction, and business-rule validation.",
    contributions: [
      "Led business discovery across quotation enquiry intake, extraction, and validation.",
      "Defined functional requirements for email/attachment processing, OCR/AI extraction, and rule standardisation.",
      "Built clickable prototypes and functional documentation supporting POC and Phase 1 delivery."
    ],
    challenges:
      "Converting varied quotation email formats and attachment structures into consistent business validation rules and structured output specs.",
    outcome:
      "Completed business discovery and POC validation; Phase 1 delivered.",
    metrics: [
      { label: "Engagement Duration", value: "~7 Months" },
      { label: "Delivery Scope", value: "Discovery • POC • Phase 1" },
      { label: "Phase 1 Status", value: "Delivered" }
    ],
    technologies: [],
    image: "/images/abs-workflow-illustration.svg",
    imageClassification: "Illustrative Workflow Diagram"
  },
  {
    id: "drinkfinda",
    number: "03",
    title: "DRINKFINDA",
    publicAlias: "Formerly known as Doozzy",
    category: "E-COMMERCE & MARKETPLACES / SAAS PWA",
    categories: ["E-commerce & Marketplaces", "SaaS & Enterprise"],
    industry: "E-Commerce & Marketplace",
    platform: "Multi-Seller Marketplace PWA",
    featured: true,
    publishable: true,
    verificationStatus: "verified",
    engagementStatus: "Ongoing",
    tagline:
      "Live multi-seller marketplace PWA (formerly Doozzy); handling independent functional discussions, prioritisation, and client coordination in the ongoing enhancement phase.",
    overview:
      "Long-term engagement on a live multi-seller marketplace Progressive Web Application (formerly known as Doozzy, maintained as one unified product record). Currently leading independent functional discussions, requirement analysis, prioritisation, client coordination, and delivery tracking during the ongoing enhancement phase.",
    role: "Business Analyst (Functional Discussions, Prioritisation & Client Coordination)",
    timeline: "Live Product — Ongoing Enhancement Phase",
    ownershipBoundary:
      "Independent functional discussions, requirement analysis, prioritisation, client coordination, and delivery tracking. Does not imply technical implementation ownership.",
    businessProblem:
      "Sustaining a live multi-seller marketplace PWA through ongoing enhancement cycles requires clear functional scoping, stakeholder prioritisation, and continuous delivery tracking.",
    keyRequirements: [
      "Independent functional discussions and requirement clarification",
      "Enhancement scoping and feature prioritisation for a live multi-seller PWA",
      "Direct client coordination during ongoing enhancement cycles",
      "Delivery tracking across cross-functional contributors"
    ],
    baResponsibilities: [
      "Lead independent functional discussions to define enhancement requirements.",
      "Analyse multi-seller marketplace rules and prepare clear functional specifications.",
      "Support backlog prioritisation aligned with client goals."
    ],
    pmCoordinationResponsibilities: [
      "Coordinate ongoing client communication, feedback reviews, and scope discussions.",
      "Track delivery progress and follow-ups across enhancement iterations."
    ],
    functionalWorkflows: [
      "Multi-seller marketplace functional enhancement analysis",
      "Client review and feature prioritisation workflow",
      "Ongoing enhancement delivery tracking on a live PWA"
    ],
    solution:
      "Established clear functional ownership of enhancement discussions, prioritisation, and delivery tracking while keeping the live marketplace roadmap aligned with client priorities.",
    technicalContext:
      "Live Multi-Seller Marketplace Progressive Web Application (PWA).",
    contributions: [
      "Handled independent functional discussions and requirement analysis for live marketplace enhancements.",
      "Managed client coordination, prioritisation, and scope alignment during the ongoing enhancement phase.",
      "Tracked delivery progress across cross-functional teams."
    ],
    challenges:
      "Prioritising enhancements on a live multi-seller marketplace while preserving consistency across existing seller and buyer workflows.",
    outcome:
      "Live multi-seller marketplace PWA with structured functional coordination and ongoing enhancement delivery tracking.",
    metrics: [
      { label: "Product State", value: "Live PWA" },
      { label: "Former Name", value: "Doozzy" },
      { label: "Current Phase", value: "Ongoing Enhancements" }
    ],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "fadeout",
    number: "04",
    title: "FADEOUT",
    category: "MOBILE APPLICATIONS / BUSINESS SOLUTIONS",
    categories: ["Mobile Applications", "Business Solutions"],
    industry: "Digital Product",
    platform: "Web & Mobile",
    featured: false,
    publishable: true,
    verificationStatus: "verified",
    engagementStatus: "Delivered",
    tagline: "BA and delivery coordination across requirements, change requests, QA coordination, and client communication.",
    overview: "Handled requirements discovery, sprint tracking, QA coordination, and client updates across delivery cycles.",
    role: "BA & Delivery Coordination",
    timeline: "",
    ownershipBoundary: "Requirement specifications, change request scoping, QA coordination, and client communication.",
    businessProblem: "The project required structured timeline coordination, frequent change requests, and clear alignment between development and business stakeholders.",
    keyRequirements: [
      "Requirement gathering & user story specifications",
      "Change request scoping and estimation alignment",
      "QA coordination & defect triage support",
      "Client status communication"
    ],
    baResponsibilities: [
      "Authored user stories, functional criteria, and change request scopes.",
      "Clarified requirement edge cases with business stakeholders."
    ],
    pmCoordinationResponsibilities: [
      "Coordinated developer task follow-ups, QA coordination, and client status updates."
    ],
    solution: "Maintained structured requirement clarity and coordinated between client stakeholders, development, and QA contributors.",
    technicalContext: "Web & Mobile Application.",
    contributions: [
      "Authored user stories, functional criteria, and test coordination notes.",
      "Coordinated developer task follow-ups and defect triage.",
      "Supported client change request discussions with clear scope boundaries."
    ],
    challenges: "Balancing incoming change requests with target sprint delivery timelines.",
    outcome: "Supported structured project delivery and client alignment.",
    metrics: [],
    technologies: ["Jira"],
    image: "/images/project_ai.jpg",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "omzaira",
    number: "05",
    title: "OMZAIRA",
    category: "BUSINESS SOLUTIONS / E-COMMERCE & PROJECT RECOVERY",
    categories: ["Business Solutions", "E-commerce & Marketplaces"],
    industry: "E-Commerce & Web",
    platform: "Web Application",
    featured: false,
    publishable: true,
    verificationStatus: "verified",
    engagementStatus: "Delivered",
    tagline: "Recovery support on a delayed project by diagnosing bottlenecks, reprioritising tasks, and improving team coordination.",
    overview: "Joined an ongoing delayed project to help diagnose bottlenecks, realign development tasks, stabilise client communication, and hand back cleanly.",
    role: "Business Analyst (Delivery Recovery Support)",
    timeline: "",
    ownershipBoundary: "Requirement audit, task reprioritisation support, and delivery coordination during recovery.",
    businessProblem: "The project was experiencing schedule drift, communication gaps, and unclear pending requirement deliverables.",
    keyRequirements: [
      "Requirement audit & backlog cleanup",
      "Developer task re-prioritisation & progress tracking",
      "Stakeholder communication stabilisation",
      "Orderly handback to primary project team"
    ],
    baResponsibilities: [
      "Audited pending requirements and resolved functional ambiguities."
    ],
    pmCoordinationResponsibilities: [
      "Diagnosed execution bottlenecks, reprioritised tasks, and coordinated daily syncs through handback."
    ],
    solution: "Created immediate requirement clarity, resolved pending dependency blockers, and supported revised delivery coordination.",
    technicalContext: "Web Application.",
    contributions: [
      "Diagnosed execution bottlenecks and restructured the pending release backlog.",
      "Coordinated daily developer syncs to remove requirement ambiguities.",
      "Supported transparent stakeholder progress milestones."
    ],
    challenges: "Gaining rapid context over an active delayed project within a short recovery window.",
    outcome: "Stabilised delivery tracking and handed the project back cleanly to the primary team.",
    metrics: [],
    technologies: ["Jira"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "myrix",
    number: "06",
    title: "MYRIX",
    category: "MOBILE APPLICATIONS / RELEASE COORDINATION",
    categories: ["Mobile Applications", "Business Solutions"],
    industry: "Digital Product",
    platform: "Web & Mobile",
    featured: false,
    publishable: true,
    verificationStatus: "verified",
    engagementStatus: "Phase 1 Delivered",
    tagline: "Release readiness and QA coordination near Phase 1 go-live, tracking client dependencies.",
    overview: "Supported Phase 1 go-live readiness by coordinating final UAT checks, bug triage follow-ups, and client sign-off dependencies.",
    role: "Business Analyst (Release Coordination)",
    timeline: "",
    ownershipBoundary: "Release readiness coordination, UAT follow-ups, and client dependency tracking for Phase 1.",
    businessProblem: "Phase 1 go-live was approaching with pending QA follow-ups and uncoordinated client dependencies.",
    keyRequirements: [
      "Phase 1 go-live readiness coordination",
      "UAT defect triage & resolution tracking",
      "Client dependency tracking & sign-off coordination",
      "Cross-functional alignment across BA, dev, and QA"
    ],
    baResponsibilities: [
      "Clarified acceptance criteria and UAT questions ahead of Phase 1 go-live."
    ],
    pmCoordinationResponsibilities: [
      "Organised release readiness checklists, bug triage follow-ups, and client dependency tracking."
    ],
    solution: "Focused on clearing open functional questions, coordinating defect triage, and tracking final launch dependencies.",
    technicalContext: "Web & Mobile Application.",
    contributions: [
      "Organised release readiness checklists and UAT reviews.",
      "Coordinated bug triage follow-ups with QA and engineering teams.",
      "Tracked client sign-off dependencies for Phase 1 launch."
    ],
    challenges: "Clearing final launch blockers under tight go-live schedule constraints.",
    outcome: "Supported Phase 1 release readiness and client sign-off.",
    metrics: [],
    technologies: ["Jira"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop",
    imageClassification: "Illustrative Placeholder"
  },
  // Internal / Pending Verification Supporting Records (retained in structure; hidden from public case study showcase until verified)
  {
    id: "moodful",
    number: "07",
    title: "MOODFUL",
    category: "BUSINESS SOLUTIONS / CROSS-FUNCTIONAL CONTINUITY",
    categories: ["Mobile Applications", "Business Solutions"],
    industry: "Consumer Wellness",
    platform: "Web & Mobile",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Maintained functional continuity through project transitions across BA and QA coordination.",
    overview: "Maintained continuity across project transitions, supporting requirement clarity and QA coordination.",
    role: "BA & Delivery Coordination Support",
    timeline: "",
    businessProblem: "Project transitions created risk of requirement fragmentation.",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "spinecloud-iq",
    number: "08",
    title: "SPINECLOUD IQ",
    category: "AI & AUTOMATION / SRS PREPARATION",
    categories: ["AI & Automation", "SaaS & Enterprise"],
    industry: "AI & Enterprise",
    platform: "Web Application",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "UI/UX alignment with enterprise design standards and SRS/FRD preparation for two entities.",
    overview: "Supported an AI initiative with UI/UX alignment and SRS/FRD specifications for two entities.",
    role: "BA / Functional & UX Coordinator",
    timeline: "",
    businessProblem: "UI alignment and multi-entity requirements needed structured documentation.",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "hogan",
    number: "09",
    title: "HOGAN",
    category: "BUSINESS SOLUTIONS / TRANSITION SUPPORT",
    categories: ["Business Solutions"],
    industry: "Enterprise Portal",
    platform: "Web Application",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Transition support clarifying pending change requests and coordinating estimations.",
    overview: "Stepped in during a project transition to clarify pending change requests and align estimations.",
    role: "Business Analyst (Transition Support)",
    timeline: "",
    businessProblem: "Availability gaps impacted ongoing change request estimations.",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "cad-block-studio",
    number: "10",
    title: "CAD BLOCK STUDIO",
    category: "BUSINESS SOLUTIONS / VENDOR COORDINATION",
    categories: ["Business Solutions"],
    industry: "CAD & Design Services",
    platform: "Web Platform",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Client-vendor management, functional coordination, deliverable review, and approval management.",
    overview: "Supported client-vendor coordination, functional reviews, and deliverable approval management.",
    role: "Business Analyst (Client-Vendor Coordination)",
    timeline: "",
    businessProblem: "",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "travorus",
    number: "11",
    title: "TRAVORUS",
    category: "BUSINESS SOLUTIONS",
    categories: ["Business Solutions"],
    industry: "",
    platform: "",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Archived project record pending verified brief and scope details.",
    overview: "",
    role: "Business Analyst",
    timeline: "",
    businessProblem: "",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "truecircle",
    number: "12",
    title: "TRUECIRCLE",
    category: "BUSINESS SOLUTIONS",
    categories: ["Business Solutions"],
    industry: "",
    platform: "",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Archived project record pending verified brief and scope details.",
    overview: "",
    role: "Business Analyst",
    timeline: "",
    businessProblem: "",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "dgsign",
    number: "13",
    title: "DGSIGN",
    category: "BUSINESS SOLUTIONS",
    categories: ["Business Solutions"],
    industry: "",
    platform: "",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Archived project record pending verified brief and scope details.",
    overview: "",
    role: "Business Analyst",
    timeline: "",
    businessProblem: "",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "biketourguide",
    number: "14",
    title: "BIKETOURGUIDE",
    category: "MOBILE APPLICATIONS",
    categories: ["Mobile Applications"],
    industry: "",
    platform: "",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Archived project record pending verified brief and scope details.",
    overview: "",
    role: "Business Analyst",
    timeline: "",
    businessProblem: "",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "fly-five-lms",
    number: "15",
    title: "FLY FIVE LMS",
    category: "SAAS & ENTERPRISE",
    categories: ["SaaS & Enterprise"],
    industry: "",
    platform: "",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Archived project record pending verified brief and scope details.",
    overview: "",
    role: "Business Analyst",
    timeline: "",
    businessProblem: "",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "pottytunity",
    number: "16",
    title: "POTTYTUNITY",
    category: "MOBILE APPLICATIONS",
    categories: ["Mobile Applications"],
    industry: "",
    platform: "",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Archived project record pending verified brief and scope details.",
    overview: "",
    role: "Business Analyst",
    timeline: "",
    businessProblem: "",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  },
  {
    id: "knit",
    number: "17",
    title: "KNIT",
    category: "BUSINESS SOLUTIONS",
    categories: ["Business Solutions"],
    industry: "",
    platform: "",
    featured: false,
    publishable: false,
    verificationStatus: "pending_verification",
    engagementStatus: "Pending Verification",
    tagline: "Archived project record pending verified brief and scope details.",
    overview: "",
    role: "Business Analyst",
    timeline: "",
    businessProblem: "",
    keyRequirements: [],
    solution: "",
    technicalContext: "",
    contributions: [],
    challenges: "",
    outcome: "",
    metrics: [],
    technologies: [],
    image: "",
    imageClassification: "Illustrative Placeholder"
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-current",
    company: "Digital Product & Enterprise Delivery",
    role: "Senior Business Analyst",
    period: "LAST 3–4 YEARS (BROADER COORDINATION)",
    location: "8 Years Experience",
    domain: "Business Analysis, Product Thinking & Delivery Coordination",
    responsibilities: [
      "Lead business analysis, requirement discovery, BRD/FRD specifications, user stories, and clickable prototypes.",
      "Handle broader delivery coordination alongside core BA work, coordinating cross-functional teams of ~5–6 members per project.",
      "Coordinate 6–8 concurrent projects at peak across planning, milestone tracking, development, and QA handoffs.",
      "Manage client discussions, requirement clarification, feedback cycles, and scope/priority alignment.",
      "Mentor approximately 10–15 junior Business Analysts and help standardise internal BA templates and review guidelines."
    ],
    keyContributions: [
      "Coordinated long-term multi-tenant SaaS PWA delivery (Mobility Budget Management, ~2.5 years) and AI middleware discovery/Phase 1 (Asia Bulk Sacks).",
      "Supported delayed projects with bottleneck analysis, task reprioritisation, and revised delivery coordination."
    ],
    highlights: ["8 Years Experience", "6–8 Peak Concurrent Projects", "~10–15 Junior BAs Mentored", "BA Practice Governance"]
  },
  {
    id: "exp-growth",
    company: "Cross-Functional Product Delivery",
    role: "Business Analyst — Product & Delivery Coordination",
    period: "GROWTH PHASE",
    location: "Cross-Functional Collaboration",
    domain: "Expanded BA, Prototyping & Stakeholder Alignment",
    responsibilities: [
      "Expanded beyond traditional requirement documentation into milestone planning, delivery coordination, and direct client communication.",
      "Authored detailed functional workflows, user stories, acceptance criteria, and wireframes/prototypes.",
      "Coordinated QA/UAT feedback cycles, change request scoping, and ongoing enhancement prioritisation."
    ],
    keyContributions: [
      "Managed ongoing enhancement phase functional discussions and client coordination for Drinkfinda (formerly Doozzy).",
      "Bridged business stakeholders, UI/UX, development, and QA contributors across web and mobile initiatives."
    ],
    highlights: ["Functional Design", "Client Communication", "UAT Coordination", "Cross-Team Alignment"]
  },
  {
    id: "exp-start",
    company: "Foundational Business Analysis",
    role: "Business Analyst",
    period: "STARTED IN 2019",
    location: "Requirement Engineering",
    domain: "Discovery, Documentation & Workflows",
    responsibilities: [
      "Began career in Business Analysis in 2019, focusing on requirement gathering and functional documentation.",
      "Conducted discovery discussions, prepared initial BRD/FRD/SRS documents, and mapped user workflows.",
      "Supported senior leads with backlog structuring, UI/UX reviews, and stakeholder meeting notes."
    ],
    keyContributions: [
      "Built a structured foundation in requirement engineering, stakeholder communication, and SDLC delivery practices."
    ],
    highlights: ["Started 2019", "Requirement Discovery", "BRD / FRD Drafting", "Workflow Mapping"]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "SYSTEM ANALYSIS & INTEGRATIONS",
    description: "Working fluently with API concepts, integration requirements, and data-flow specifications alongside engineering teams.",
    skills: [
      { name: "REST API concepts", tags: ["Endpoints", "Payloads"] },
      { name: "Third-party integration requirements", tags: ["Integrations", "Scope"] },
      { name: "Request and response understanding", tags: ["JSON", "Status Flows"] },
      { name: "Data-flow analysis", tags: ["Mapping", "Boundaries"] },
      { name: "Functional integration validation", tags: ["Verification", "QA"] }
    ]
  },
  {
    category: "DATA & BACKEND UNDERSTANDING",
    description: "Understanding data structures, role-based access, and backend business rules to define clear functional logic.",
    skills: [
      { name: "Database concepts and relationships", tags: ["Entities", "Relations"] },
      { name: "Data mapping and validation", tags: ["Rules", "Integrity"] },
      { name: "Backend business workflows", tags: ["Logic", "Processing"] },
      { name: "Admin panels and role-based access", tags: ["RBAC", "Permissions"] },
      { name: "Data processing requirements", tags: ["Inputs", "Outputs"] }
    ]
  },
  {
    category: "CLOUD & DEPLOYMENT AWARENESS",
    description: "Practical awareness of hosting environments, AWS services, and release steps for smooth go-live coordination.",
    skills: [
      { name: "AWS ecosystem awareness", tags: ["Cloud", "Hosting"] },
      { name: "EC2, S3, RDS and CloudFront", tags: ["Compute", "Storage", "CDN"] },
      { name: "SSL and domain configuration awareness", tags: ["DNS", "HTTPS"] },
      { name: "Deployment environments", tags: ["Staging", "Production"] },
      { name: "Release and go-live coordination", tags: ["Cutover", "Readiness"] }
    ]
  },
  {
    category: "AI & EMERGING TECHNOLOGIES",
    description: "Applying AI-assisted workflows, document extraction concepts, and rule validation in business analysis and discovery.",
    skills: [
      { name: "AI-powered business workflows", tags: ["Automation", "Workflows"] },
      { name: "LLM and API integration concepts", tags: ["Prompts", "APIs"] },
      { name: "OCR and document processing", tags: ["Attachments", "Parsing"] },
      { name: "AI-assisted data extraction", tags: ["Structured Data", "Enquiry"] },
      { name: "Business-rule validation and automation", tags: ["Rules", "Standardisation"] }
    ]
  },
  {
    category: "DIGITAL PRODUCT PLATFORMS",
    description: "Defining functional specifications and coordinating delivery across diverse digital product architectures.",
    skills: [
      { name: "SaaS and multi-tenant platforms", tags: ["Tenants", "Operations"] },
      { name: "Progressive Web Applications", tags: ["PWA", "Cross-Device"] },
      { name: "Web and mobile applications", tags: ["Web", "iOS", "Android"] },
      { name: "Admin and user-facing platforms", tags: ["Portals", "Workflows"] },
      { name: "Marketplaces and enterprise systems", tags: ["Multi-Seller", "Enterprise"] }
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
    description: "Multi-tenant mobility and sustainability SaaS PWA functional workflow across ~2.5 years.",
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
    title: "Fadeout BA & Delivery Coordination Map",
    category: "Dashboard",
    description: "Cross-functional requirement tracking and client change request flow.",
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop",
    aspect: "aspect-square"
  },
  {
    id: "g4",
    title: "Omzaira Project Recovery Framework",
    category: "Architecture",
    description: "Bottleneck diagnosis and task reprioritisation coordination workflow.",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
    aspect: "aspect-video"
  },
  {
    id: "g5",
    title: "BA Practice & Governance Framework",
    category: "Certificate",
    description: "Documentation templates, review guidelines, and requirement quality standards.",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
    aspect: "aspect-square"
  },
  {
    id: "g6",
    title: "ABS AI Middleware Quotation Flow",
    category: "Process",
    description: "Email & attachment intake, OCR/AI extraction, and business-rule validation diagram.",
    imageUrl: "/images/abs-workflow-illustration.svg",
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

/**
 * Returns only verified, publicly publishable project records so
 * pending-verification records remain preserved internally without
 * being publicly displayed as completed case studies.
 */
export function getPublishedProjects(records: Project[] = projectsData): Project[] {
  return getUniqueProjects(records).filter(
    (project) => project.publishable !== false && project.verificationStatus !== "pending_verification"
  );
}

export function getProjectCount(records: Project[] = projectsData): number {
  return getPublishedProjects(records).length;
}
