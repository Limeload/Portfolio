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
    role: "UI Engineer — Design-to-Code",
    company: "Patient Studio",
    location: "USA, Remote",
    startDate: "Sep 2021",
    endDate: "Mar 2022",
    description: [
      "Partnered with product and design to implement React Native UI components from Figma specs — including patient intake forms, appointment flows, and in-app messaging.",
      "Translated design system components into reusable React Native primitives, reducing time-to-implementation for new screens by ~40% across the team.",
      "Collaborated in daily design reviews, contributing UX feedback on component states, edge cases, and accessibility issues before development hand-off.",
      "Built a real-time patient–doctor chat widget with WebSocket integration — contributed to the interaction spec alongside the design lead.",
      "Coordinated cross-functional sprint delivery across design, backend, and QA, acting as the bridge between Figma prototypes and production implementation.",
    ],
    skills: ["React Native", "Figma hand-off", "Design Systems", "Component Architecture", "UX Collaboration"],
  },
  {
    id: "streamoid",
    role: "Visual Taxonomy & Fashion Consultant",
    company: "Streamoid — AI for Fashion Retail",
    location: "India, On-site",
    startDate: "Aug 2018",
    endDate: "Jan 2019",
    description: [
      "Defined structured visual taxonomies for fashion product metadata, directly shaping the ontology used by Streamoid's AI-powered visual search and recommendation models.",
      "Applied fashion design expertise (Raffles Design Institute graduate) to annotate product images with bounding boxes, style attributes, and category labels — building the training dataset for ML classification models.",
      "Collaborated with engineers to validate visual search output quality, surfacing labeling inconsistencies that degraded model accuracy.",
      "Built and documented activewear image combination pipelines, creating thousands of outfit compositions used in lookbook recommendation features.",
    ],
    skills: ["Visual Design", "Information Architecture", "Data Annotation", "Fashion Taxonomy", "Visual Search"],
  },
];
