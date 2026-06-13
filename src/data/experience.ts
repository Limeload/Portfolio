export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  description: string[];
  skills: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "patient-studio",
    role: "UI Engineer Intern",
    company: "Patient Studio",
    location: "USA, Remote",
    startDate: "Sep 2021",
    endDate: "Mar 2022",
    description: [
      "Built React Native UI components with Apollo GraphQL queries and mutations for a patient management platform.",
      "Facilitated daily stand-ups and coordinated cross-functional sprint delivery across design, backend, and QA teams.",
      "Built dynamic patient form pages with reusable components and REST/GraphQL API integrations, reducing form build time by ~40%.",
      "Launched a real-time patient–doctor chat widget with WebSocket integration, improving in-app communication response times.",
    ],
    skills: ["React Native", "Apollo GraphQL", "TypeScript", "REST APIs", "WebSockets"],
  },
  {
    id: "streamoid",
    role: "Fashion Consultant",
    company: "Streamoid - AI for Fashion Retail",
    location: "India, On-site",
    startDate: "Aug 2018",
    endDate: "Jan 2019",
    description: [
      "Structured high-quality metadata for fashion products to support ML model training and visual search.",
      "Built a pipeline for inventory categorization and created thousands of activewear image combinations.",
      "Helped streamline AI-powered fashion tagging systems by annotating product images with bounding boxes.",
    ],
    skills: ["Data Annotation", "Metadata Structuring", "Inventory Categorization", "Visual Search", "Computer Vision"],

  }
];
