export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Design Tools",
    skills: ["Figma", "FigJam", "Adobe XD", "Principle", "Framer", "Zeplin"],
  },
  {
    category: "Prototyping & Interaction",
    skills: [
      "Figma Prototyping",
      "Figma Variables",
      "Component Properties",
      "Auto Layout",
      "Interactive Components",
      "Micro-interactions",
    ],
  },
  {
    category: "UX Research Methods",
    skills: [
      "User Interviews",
      "Usability Testing",
      "Contextual Inquiry",
      "Journey Mapping",
      "Service Blueprinting",
      "Affinity Diagramming",
      "First-Click Testing",
      "Card Sorting",
    ],
  },
  {
    category: "UX Writing & Content",
    skills: [
      "Plain Language",
      "Microcopy",
      "Information Architecture",
      "Content Strategy",
      "Voice & Tone Guidelines",
      "Error Message Design",
    ],
  },
  {
    category: "Accessibility",
    skills: [
      "WCAG 2.2 AA/AAA",
      "ARIA Patterns",
      "Keyboard Navigation",
      "Screen Reader Testing",
      "VoiceOver",
      "NVDA",
      "Color Contrast Audit",
      "Accessible Data Viz",
    ],
  },
  {
    category: "AI Product Design",
    skills: [
      "Human-in-the-Loop UX",
      "AI Confidence Indicators",
      "Explanation UI Patterns",
      "Prompt UX",
      "NIST AI RMF",
      "Google PAIR Guidebook",
    ],
  },
  {
    category: "Design Systems",
    skills: [
      "Design Tokens",
      "Component Architecture",
      "Figma Libraries",
      "Storybook",
      "Pattern Documentation",
      "Contribution Workflows",
    ],
  },
];

export const certifications = [
  {
    title: "Figma & UX/UI Design — Udemy",
    issuer: "Udemy",
    issueDate: "In Progress",
    credentialUrl: "https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/",
  },
  {
    title: "Service Design for the Real World — Udemy",
    issuer: "Udemy",
    issueDate: "In Progress",
    credentialUrl: "https://www.udemy.com/course/service-design-for-the-real-world-a-practical-introduction/",
  },
  {
    title: "UX Writing — Udemy",
    issuer: "Udemy",
    issueDate: "In Progress",
    credentialUrl: "https://www.udemy.com/course/ux-writing/",
  },
  {
    title: "UX Designer Accessibility Guide — Udemy",
    issuer: "Udemy",
    issueDate: "In Progress",
    credentialUrl: "https://www.udemy.com/course/the-ux-designers-accessibility-guide/",
  },
  {
    title: "Design AI Products — Udemy",
    issuer: "Udemy",
    issueDate: "In Progress",
    credentialUrl: "https://www.udemy.com/course/design-ai-products/",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issueDate: "Mar 2025",
    credentialUrl: "https://www.credly.com/badges/2ff984b9-035c-475c-b79c-7a3b86ec532d/linked_in_profile",
  },
  {
    title: "JP Morgan Software Engineering Job Simulation",
    issuer: "Forage",
    issueDate: "Oct 2023",
    credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/R5iK7HMxJGBgaSbvk_J.P.%20Morgan_gDao49w8hdHAQka7p_1698263689002_completion_certificate.pdf",
  },
];

export const education = [
  {
    school: "Per Scholas Chicago",
    program: "AWS re/Start — Cloud & IT Fundamentals",
    period: "2024 – 2025",
    location: "Chicago, IL",
  },
  {
    school: "Flatiron School",
    program: "Software Engineering Bootcamp",
    period: "2022 – 2023",
    location: "Chicago, IL",
  },
  {
    school: "Raffles Design Institute",
    program: "Bachelor of Design in Fashion/Apparel Design",
    period: "2013 – 2017",
    location: "Singapore",
  },
  {
    school: "Coventry University",
    program: "Bachelor of Arts (Hons) in Fashion/Apparel Design",
    period: "2017 – 2018",
    location: "Coventry, UK",
  },
];
