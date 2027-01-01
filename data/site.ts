export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://isaac-executive-portfolio.vercel.app"
).replace(/\/$/, "");

export const profile = {
  name: "Ihoon Isaac",
  eyebrow: "Executive Virtual Assistant",
  title: "Executive Virtual Assistant | Digital Operations & AI Automation",
  tagline: "I help founders and executives reclaim time, organize operations, and build smarter workflows.",
  summary: "Technology-enabled executive support across calendars, communication, research, CRM, digital operations, automation and technical systems.",
  location: "Remote · West Africa Time",
  availability: "Available for full-time and long-term support",
  email: "Isaacihoon@gmail.com",
  phone: "+234 806 943 6267",
  whatsapp: "https://wa.me/2348069436267",
  calendly: "https://calendly.com/isaacihoon/executive-va-discovery",
  siteUrl,
  techPortfolioUrl: "https://isaacihoon-python.github.io/Tech_Portfolio/",
  ctaCopy: "Book a Strategy Call",
  contactCopy: "If you're looking for executive support backed by digital operations, AI automation and technical capability, let's talk.",
};

export const socials = [
  { label: "Tech Portfolio", href: "https://isaacihoon-python.github.io/Tech_Portfolio/", group: "Technical" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ihoon-a-isaac", group: "Professional" },
  { label: "Danovate Profile", href: "https://danovatesolutions.org/isaac-aondohemba-ihoon/", group: "Professional" },
  { label: "GitHub", href: "https://github.com/IsaacIhoon-python", group: "Technical" },
  { label: "Replit", href: "https://replit.com/refer/demightisaac", group: "Technical" },
  { label: "YouTube", href: "https://youtube.com/@ihoonisaac", group: "Media" },
  { label: "Instagram", href: "https://www.instagram.com/isaac_ihoon", group: "Media" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01c38988a8b4cf9de1?mp_source=share", group: "Professional" },
];

export const services = [
  { number: "01", title: "Executive Support", description: "Protecting executive time, communication, priorities and follow-through.", items: ["Calendar management", "Inbox & email", "Meetings & agendas", "Travel planning", "Research & briefings", "Follow-ups & action tracking"] },
  { number: "02", title: "Digital Operations", description: "Keeping the systems, information and workflows behind the business organized.", items: ["CRM management", "Project coordination", "Data management", "Reporting", "SOP development", "Process improvement"] },
  { number: "03", title: "AI & Automation", description: "Turning repetitive work into repeatable systems with AI, integrations and automation.", items: ["Zapier & Make", "AI workflows", "CRM automation", "API integrations", "Data automation", "Workflow optimization"] },
  { number: "04", title: "Technical Support", description: "Practical technology capability when executive operations need more than administration.", items: ["Website updates", "Web development", "Technical troubleshooting", "REST APIs", "Databases", "Performance optimization"] },
];

export const processSteps = [
  ["01", "Understand", "Priorities, systems and constraints."],
  ["02", "Organize", "Information, tasks and workflows."],
  ["03", "Execute", "Accurate, proactive support."],
  ["04", "Improve", "Find friction and bottlenecks."],
  ["05", "Automate", "AI, no-code, APIs or code."],
  ["06", "Document", "SOPs, reporting and continuity."],
];

export const experience = [
  { dates: "MAR 2024 — PRESENT", title: "Executive Virtual Assistant", company: "AVGA Digital Hub", description: "Support executive calendars, inboxes, client communication, meetings, CRM workflows, SOPs, reporting, presentations, digital operations, website updates and workflow automation.", highlights: ["~30% administrative-time reduction through automation", "Google Workspace · HubSpot · Trello · Notion · Zapier"] },
  { dates: "2023 — PRESENT", title: "Front-End Developer / Technology & Digital Solutions Specialist", company: "Danovate Solutions Limited", description: "Build responsive web interfaces, reusable components and API-connected experiences while collaborating in distributed Agile/Scrum environments and optimizing application performance.", highlights: ["35% engagement improvement", "25% faster implementation", "40% lower load time"] },
  { dates: "JUN 2025 — JUN 2026", title: "Administrative Clerk", company: "The Church of Jesus Christ of Latter-day Saints", description: "Support digital administration, confidential records, reporting, leadership communication, technology adoption and troubleshooting across multiple units.", highlights: ["10+ units supported", "20% fewer support tickets", "Data integrity & confidentiality"] },
  { dates: "JUN 2025 — JUN 2026", title: "Records & Administrative Clerk", company: "The Church of Jesus Christ of Latter-day Saints", description: "Maintained confidential membership and financial records, improved document organization and supported reporting and audit processes.", highlights: ["99.9% record accuracy", "50% faster reporting"] },
];

export const credentials = [
  { title: "B.Sc. Mass Communication", details: "Benue State University, Makurdi, Nigeria · Completed December 2017" },
  { title: "Diploma — Web & Computer Programming", details: "Brigham Young University–Idaho · Completed June 2026" },
  { title: "Executive Virtual Assistant Training", details: "AVGA Digital Hub · Completed March 2025" },
  { title: "Professional Development", details: "HubSpot Inbound Marketing · AI productivity · Workflow automation · Excel / Google Sheets · SQL & database management" },
];

export const tools = [
  { category: "EXECUTE", tools: ["Google Workspace", "Microsoft 365", "Calendly", "Zoom", "Slack"] },
  { category: "ORGANIZE", tools: ["HubSpot", "Zoho CRM", "Zendesk", "Freshdesk", "Intercom", "Notion", "Asana", "Trello"] },
  { category: "AUTOMATE", tools: ["Zapier", "Make", "ChatGPT API", "Gemini", "Claude", "SimAI"] },
  { category: "BUILD", tools: ["HTML/CSS", "JavaScript", "Python", "SQL", "React", "Next.js", "Node.js"] },
  { category: "DATA", tools: ["Excel", "Google Sheets", "MySQL", "MongoDB"] },
  { category: "DEPLOY", tools: ["Git/GitHub", "Vercel", "Netlify", "AWS", "Firebase", "cPanel"] },
];
