export type AwardCategory = "certification" | "hackathon" | "scholarship" | "recognition" | "speaking";

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: AwardCategory;
  credentialUrl?: string;
  description?: string;
}

export const awards: Award[] = [
  {
    id: "udemy-figma-ux",
    title: "Figma & UX/UI Design — Complete Course",
    issuer: "Udemy",
    date: "In Progress",
    category: "certification",
    credentialUrl: "https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/",
    description: "End-to-end UX/UI design using Figma — prototyping, interaction design, design systems, and user experience fundamentals.",
  },
  {
    id: "udemy-service-design",
    title: "Service Design for the Real World",
    issuer: "Udemy",
    date: "In Progress",
    category: "certification",
    credentialUrl: "https://www.udemy.com/course/service-design-for-the-real-world-a-practical-introduction/",
    description: "Practical service design methods: blueprinting, journey mapping, touchpoint analysis, and stakeholder facilitation.",
  },
  {
    id: "udemy-ux-writing",
    title: "UX Writing",
    issuer: "Udemy",
    date: "In Progress",
    category: "certification",
    credentialUrl: "https://www.udemy.com/course/ux-writing/",
    description: "Microcopy, error messages, plain language, voice and tone guidelines, and content strategy for digital products.",
  },
  {
    id: "udemy-accessibility",
    title: "The UX Designer's Accessibility Guide",
    issuer: "Udemy",
    date: "In Progress",
    category: "certification",
    credentialUrl: "https://www.udemy.com/course/the-ux-designers-accessibility-guide/",
    description: "WCAG 2.2, ARIA, keyboard navigation, screen reader testing, and accessible component design patterns.",
  },
  {
    id: "udemy-ai-product",
    title: "Design AI Products",
    issuer: "Udemy",
    date: "In Progress",
    category: "certification",
    credentialUrl: "https://www.udemy.com/course/design-ai-products/",
    description: "Human-AI interaction patterns, AI transparency, confidence indicators, and designing for uncertainty and trust.",
  },
  {
    id: "raffles-design",
    title: "Bachelor of Design — Fashion & Apparel",
    issuer: "Raffles Design Institute, Singapore",
    date: "2017",
    category: "recognition",
    description: "Four-year design education covering visual composition, materials, pattern-making, and design process methodology — the foundation of a systems-thinking design practice.",
  },
  {
    id: "coventry-arts",
    title: "BA (Hons) Fashion & Apparel Design",
    issuer: "Coventry University, UK",
    date: "2018",
    category: "recognition",
    description: "Honours-level design research, critical studies, and professional portfolio development.",
  },
  {
    id: "jpmorgan-sim",
    title: "Software Engineering Job Simulation",
    issuer: "J.P. Morgan / Forage",
    date: "Oct 2023",
    category: "certification",
    credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/R5iK7HMxJGBgaSbvk_J.P.%20Morgan_gDao49w8hdHAQka7p_1698263689002_completion_certificate.pdf",
    description: "Financial data visualization and design-to-code implementation — relevant to enterprise product design contexts.",
  },
];
