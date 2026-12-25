export interface CanonicalTool {
  id: string;
  name: string;
  logo?: string;
  fallbackIcon?: string;
  description?: string;
}

export interface ToolPlacement {
  id: string;
  canonicalId?: string;
  name?: string;
  description?: string;
  fallbackIcon?: string;
  useFallbackOnly?: boolean;
}

export interface ToolSubgroup {
  id: string;
  title: string;
  spanFullOnDesktop?: boolean;
  items: ToolPlacement[];
}

export interface ToolCategory {
  id: string;
  number: string;
  name: string;
  icon: string;
  featured: ToolPlacement[];
  additional: ToolPlacement[];
  subgroups?: ToolSubgroup[];
}

export const canonicalTools: Record<string, CanonicalTool> = {
  // Category 01: Project & Delivery Management
  jira: {
    id: "jira",
    name: "Jira",
    logo: "/logos/jira.svg",
    description:
      "Sprint tracking, backlog refinement, dependency mapping, and cross-team delivery workflows.",
  },
  "zoho-projects": {
    id: "zoho-projects",
    name: "Zoho Projects",
    logo: "/logos/zoho.svg",
    description:
      "Milestone planning, task allocation, status tracking, and structured delivery coordination.",
  },
  trello: {
    id: "trello",
    name: "Trello",
    logo: "/logos/trello.svg",
    description:
      "Visual Kanban boards for lightweight task triage, sprint progress, and team alignment.",
  },
  basecamp: {
    id: "basecamp",
    name: "Basecamp",
    logo: "/logos/basecamp.svg",
    description:
      "Centralised client communication, milestone check-ins, and structured deliverable feedback.",
  },
  asana: {
    id: "asana",
    name: "Asana",
    logo: "/logos/asana.svg",
  },
  "jetbrains-space": {
    id: "jetbrains-space",
    name: "JetBrains Space",
    logo: "/logos/jetbrains-space.svg",
  },
  "internal-pm-tools": {
    id: "internal-pm-tools",
    name: "Internal Project Management Tools",
    fallbackIcon: "FolderKanban",
  },

  // Category 02: Business Analysis & Documentation
  confluence: {
    id: "confluence",
    name: "Confluence",
    logo: "/logos/confluence.svg",
    description:
      "Living functional specifications, decision logs, meeting notes, and shared product wikis.",
  },
  "microsoft-word": {
    id: "microsoft-word",
    name: "Microsoft Word",
    logo: "/logos/microsoft-word.svg",
    description:
      "Structured BRDs, FRDs, SRS documentation, scope baselines, and stakeholder sign-off packs.",
  },
  "microsoft-excel": {
    id: "microsoft-excel",
    name: "Microsoft Excel",
    logo: "/logos/microsoft-excel.svg",
    description:
      "Data mapping matrices, traceability tables, UAT trackers, and effort breakdowns.",
  },
  notion: {
    id: "notion",
    name: "Notion",
    logo: "/logos/notion.svg",
    description:
      "Structured requirement trackers, discovery notes, functional hubs, and knowledge bases.",
  },
  "google-docs": {
    id: "google-docs",
    name: "Google Docs",
    logo: "/logos/google-docs.svg",
    description:
      "Collaborative requirement drafting, inline stakeholder reviews, and iterative scope alignment.",
  },
  "microsoft-onenote": {
    id: "microsoft-onenote",
    name: "Microsoft OneNote",
    logo: "/logos/microsoft-onenote.svg",
  },
  "google-sheets": {
    id: "google-sheets",
    name: "Google Sheets",
    logo: "/logos/google-sheets.svg",
  },
  "internal-doc-tools": {
    id: "internal-doc-tools",
    name: "Internal Documentation Tools",
    fallbackIcon: "BookOpen",
  },

  // Category 03: Design, Wireframing & Process Mapping
  figma: {
    id: "figma",
    name: "Figma",
    logo: "/logos/figma.svg",
    description:
      "Reviewing interactive UI/UX prototypes, annotating user journeys, and validating edge cases.",
  },
  balsamiq: {
    id: "balsamiq",
    name: "Balsamiq",
    logo: "/logos/balsamiq.svg",
    description:
      "Rapid low-fidelity wireframes to validate layout and requirements before UI design.",
  },
  miro: {
    id: "miro",
    name: "Miro",
    logo: "/logos/miro.svg",
    description:
      "Collaborative discovery workshops, user-flow mapping, and stakeholder alignment boards.",
  },
  lucidchart: {
    id: "lucidchart",
    name: "Lucidchart",
    logo: "/logos/lucidchart.svg",
    description:
      "Structured system workflows, swimlane process maps, and state-transition diagrams.",
  },
  figjam: {
    id: "figjam",
    name: "FigJam",
    fallbackIcon: "Shapes",
  },
  "adobe-xd": {
    id: "adobe-xd",
    name: "Adobe XD",
    logo: "/logos/adobe-xd.svg",
  },
  "diagrams-net": {
    id: "diagrams-net",
    name: "Draw.io / diagrams.net",
    logo: "/logos/diagrams-net.svg",
  },
  "microsoft-visio": {
    id: "microsoft-visio",
    name: "Microsoft Visio",
    logo: "/logos/microsoft-visio.svg",
  },
  "axure-rp": {
    id: "axure-rp",
    name: "Axure RP",
    fallbackIcon: "Workflow",
  },

  // Category 04: API, Technical Analysis & QA
  postman: {
    id: "postman",
    name: "Postman",
    logo: "/logos/postman.svg",
    description:
      "Inspecting REST endpoints, verifying request/response payloads, and validating integrations.",
  },
  swagger: {
    id: "swagger",
    name: "Swagger / OpenAPI",
    logo: "/logos/swagger.svg",
    description:
      "Reviewing endpoint contracts, schemas, request parameters, and response status codes.",
  },
  lambdatest: {
    id: "lambdatest",
    name: "LambdaTest",
    fallbackIcon: "MonitorCheck",
    description:
      "Coordinating cross-browser and multi-device compatibility validation before release.",
  },
  "json-viewer": {
    id: "json-viewer",
    name: "JSON Viewer / Formatter",
    fallbackIcon: "Braces",
  },

  // Category 05: AI & Automation
  chatgpt: {
    id: "chatgpt",
    name: "ChatGPT",
    logo: "/logos/chatgpt.svg",
    description:
      "Requirement synthesis, edge-case exploration, prompt refinement, and workflow ideation.",
  },
  claude: {
    id: "claude",
    name: "Claude",
    logo: "/logos/claude.svg",
    description:
      "Long-context specification analysis, prompt engineering, and business-rule validation.",
  },
  "google-gemini": {
    id: "google-gemini",
    name: "Google Gemini",
    logo: "/logos/google-gemini.svg",
    description:
      "Structured research synthesis, multimodal exploration, and workflow testing.",
  },
  "openai-codex": {
    id: "openai-codex",
    name: "OpenAI Codex",
    logo: "/logos/openai-codex.svg",
    description:
      "AI-assisted workflow prototyping, agent configuration, and functional output verification.",
  },
  windsurf: {
    id: "windsurf",
    name: "Windsurf",
    logo: "/logos/windsurf.svg",
  },
  make: {
    id: "make",
    name: "Make",
    logo: "/logos/make.svg",
  },
  elevenlabs: {
    id: "elevenlabs",
    name: "ElevenLabs",
    logo: "/logos/elevenlabs.svg",
  },
  perplexity: {
    id: "perplexity",
    name: "Perplexity",
    logo: "/logos/perplexity.svg",
  },
  "retell-ai": {
    id: "retell-ai",
    name: "Retell AI",
    logo: "/logos/retell-ai.svg",
  },

  // Category 06: Communication & Collaboration
  slack: { id: "slack", name: "Slack", logo: "/logos/slack.svg" },
  "microsoft-teams": {
    id: "microsoft-teams",
    name: "Microsoft Teams",
    logo: "/logos/microsoft-teams.svg",
  },
  zoom: { id: "zoom", name: "Zoom", logo: "/logos/zoom.svg" },
  "google-meet": {
    id: "google-meet",
    name: "Google Meet",
    logo: "/logos/google-meet.svg",
  },
  "google-chat": {
    id: "google-chat",
    name: "Google Chat",
    logo: "/logos/google-chat.svg",
  },
  skype: { id: "skype", name: "Skype", logo: "/logos/skype.svg" },
  discord: { id: "discord", name: "Discord", logo: "/logos/discord.svg" },
  loom: { id: "loom", name: "Loom", logo: "/logos/loom.svg" },
  whatsapp: { id: "whatsapp", name: "WhatsApp", logo: "/logos/whatsapp.svg" },
  "microsoft-outlook": {
    id: "microsoft-outlook",
    name: "Microsoft Outlook",
    logo: "/logos/microsoft-outlook.svg",
  },
  gmail: { id: "gmail", name: "Gmail", logo: "/logos/gmail.svg" },

  // Category 06: Development & Repository Collaboration
  github: { id: "github", name: "GitHub", logo: "/logos/github.svg" },
  gitlab: { id: "gitlab", name: "GitLab", logo: "/logos/gitlab.svg" },
  bitbucket: { id: "bitbucket", name: "Bitbucket", logo: "/logos/bitbucket.svg" },
  "jetbrains-ides": {
    id: "jetbrains-ides",
    name: "JetBrains IDEs",
    logo: "/logos/jetbrains.svg",
  },

  // Category 06: Cloud, Deployment & Infrastructure
  "aws-management-console": {
    id: "aws-management-console",
    name: "AWS Management Console",
    logo: "/logos/aws.svg",
  },
  "aws-cloudwatch": {
    id: "aws-cloudwatch",
    name: "AWS CloudWatch",
    logo: "/logos/aws-cloudwatch.svg",
  },
  "hetzner-cloud": {
    id: "hetzner-cloud",
    name: "Hetzner Cloud",
    logo: "/logos/hetzner.svg",
  },
  digitalocean: {
    id: "digitalocean",
    name: "DigitalOcean",
    logo: "/logos/digitalocean.svg",
  },
  cloudflare: {
    id: "cloudflare",
    name: "Cloudflare",
    logo: "/logos/cloudflare.svg",
  },
  vercel: { id: "vercel", name: "Vercel", logo: "/logos/vercel.svg" },
  netlify: { id: "netlify", name: "Netlify", logo: "/logos/netlify.svg" },
  "new-relic": {
    id: "new-relic",
    name: "New Relic",
    logo: "/logos/new-relic.svg",
  },

  // Category 06: CRM & Business Operations
  "zoho-crm": { id: "zoho-crm", name: "Zoho CRM", logo: "/logos/zoho.svg" },
  odoo: { id: "odoo", name: "Odoo", logo: "/logos/odoo.svg" },
  hubspot: { id: "hubspot", name: "HubSpot", logo: "/logos/hubspot.svg" },

  // Category 06: Office, Reporting & Data Analysis
  "microsoft-powerpoint": {
    id: "microsoft-powerpoint",
    name: "Microsoft PowerPoint",
    logo: "/logos/microsoft-powerpoint.svg",
  },
  "google-slides": {
    id: "google-slides",
    name: "Google Slides",
    logo: "/logos/google-slides.svg",
  },
  "google-forms": {
    id: "google-forms",
    name: "Google Forms",
    logo: "/logos/google-forms.svg",
  },
  "microsoft-forms": {
    id: "microsoft-forms",
    name: "Microsoft Forms",
    logo: "/logos/microsoft-forms.svg",
  },
  "google-analytics": {
    id: "google-analytics",
    name: "Google Analytics",
    logo: "/logos/google-analytics.svg",
  },
  "firebase-analytics": {
    id: "firebase-analytics",
    name: "Firebase Analytics",
    logo: "/logos/firebase.svg",
  },
};

export const toolCategories: ToolCategory[] = [
  {
    id: "project-delivery",
    number: "01",
    name: "Project & Delivery Management",
    icon: "Kanban",
    featured: [
      { id: "jira" },
      { id: "zoho-projects" },
      { id: "trello" },
      { id: "basecamp" },
    ],
    additional: [
      { id: "asana" },
      { id: "jetbrains-space" },
      { id: "internal-pm-tools" },
    ],
  },
  {
    id: "ba-documentation",
    number: "02",
    name: "Business Analysis & Documentation",
    icon: "FileText",
    featured: [
      { id: "confluence" },
      { id: "microsoft-word" },
      { id: "microsoft-excel" },
      { id: "notion" },
      { id: "google-docs" },
    ],
    additional: [
      { id: "microsoft-onenote" },
      { id: "google-sheets" },
      { id: "internal-doc-tools" },
    ],
  },
  {
    id: "design-mapping",
    number: "03",
    name: "Design, Wireframing & Process Mapping",
    icon: "PenTool",
    featured: [
      { id: "figma" },
      { id: "balsamiq" },
      { id: "miro" },
      { id: "lucidchart" },
    ],
    additional: [
      { id: "figjam" },
      { id: "adobe-xd" },
      { id: "diagrams-net" },
      { id: "microsoft-visio" },
      { id: "axure-rp" },
    ],
  },
  {
    id: "api-qa",
    number: "04",
    name: "API, Technical Analysis & QA",
    icon: "Terminal",
    featured: [
      { id: "postman" },
      { id: "swagger" },
      { id: "lambdatest" },
    ],
    additional: [
      { id: "json-viewer" },
      { id: "jira-bug-tracking", canonicalId: "jira", name: "Jira Bug Tracking" },
      {
        id: "google-sheets-test-cases",
        canonicalId: "google-sheets",
        name: "Google Sheets Test Cases",
      },
      {
        id: "postman-api-testing",
        canonicalId: "postman",
        name: "Postman API Testing",
        useFallbackOnly: true,
        fallbackIcon: "CheckSquare",
      },
    ],
  },
  {
    id: "ai-automation",
    number: "05",
    name: "AI & Automation",
    icon: "Sparkles",
    featured: [
      { id: "chatgpt" },
      { id: "claude" },
      { id: "google-gemini" },
      { id: "openai-codex" },
    ],
    additional: [
      { id: "windsurf" },
      { id: "make" },
      { id: "elevenlabs" },
      { id: "perplexity" },
      { id: "retell-ai" },
    ],
  },
  {
    id: "collaboration-platforms",
    number: "06",
    name: "Collaboration, Development & Business Platforms",
    icon: "Layers",
    featured: [],
    additional: [],
    subgroups: [
      {
        id: "communication-collaboration",
        title: "Communication & Collaboration",
        spanFullOnDesktop: true,
        items: [
          { id: "slack" },
          { id: "microsoft-teams" },
          { id: "zoom" },
          { id: "google-meet" },
          { id: "google-chat" },
          { id: "skype" },
          { id: "discord" },
          { id: "loom" },
          { id: "whatsapp" },
          { id: "microsoft-outlook" },
          { id: "gmail" },
        ],
      },
      {
        id: "dev-repository",
        title: "Development & Repository Collaboration",
        items: [
          { id: "github" },
          { id: "gitlab" },
          { id: "bitbucket" },
          { id: "jetbrains-ides" },
        ],
      },
      {
        id: "crm-operations",
        title: "CRM & Business Operations",
        items: [
          { id: "zoho-crm" },
          { id: "odoo" },
          { id: "hubspot" },
        ],
      },
      {
        id: "cloud-infrastructure",
        title: "Cloud, Deployment & Infrastructure",
        items: [
          { id: "aws-management-console" },
          { id: "aws-cloudwatch" },
          { id: "hetzner-cloud" },
          { id: "digitalocean" },
          { id: "cloudflare" },
          { id: "vercel" },
          { id: "netlify" },
          { id: "new-relic" },
        ],
      },
      {
        id: "office-reporting",
        title: "Office, Reporting & Data Analysis",
        items: [
          { id: "microsoft-powerpoint" },
          { id: "google-slides" },
          { id: "google-forms" },
          { id: "microsoft-forms" },
          { id: "google-analytics" },
          { id: "firebase-analytics" },
        ],
      },
    ],
  },
];

export interface ResolvedTool {
  key: string;
  canonicalId: string;
  name: string;
  logo?: string;
  fallbackIcon?: string;
  description?: string;
}

export function resolveToolPlacement(placement: ToolPlacement): ResolvedTool {
  const canonicalId = placement.canonicalId || placement.id;
  const canonical = canonicalTools[canonicalId];
  return {
    key: placement.id,
    canonicalId,
    name: placement.name || canonical?.name || placement.id,
    logo: placement.useFallbackOnly ? undefined : canonical?.logo,
    fallbackIcon: placement.fallbackIcon || canonical?.fallbackIcon,
    description: placement.description || canonical?.description,
  };
}

export function getCategoryUniqueToolCount(category: ToolCategory): number {
  const uniqueIds = new Set<string>();
  for (const item of category.featured) {
    uniqueIds.add(item.canonicalId || item.id);
  }
  for (const item of category.additional) {
    uniqueIds.add(item.canonicalId || item.id);
  }
  if (category.subgroups) {
    for (const group of category.subgroups) {
      for (const item of group.items) {
        uniqueIds.add(item.canonicalId || item.id);
      }
    }
  }
  return uniqueIds.size;
}
