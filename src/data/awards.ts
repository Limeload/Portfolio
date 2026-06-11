export type AwardCategory = "certification" | "hackathon" | "scholarship" | "recognition" | "speaking";

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: AwardCategory;
  credentialUrl?: string;
  description?: string;
  icon?: string;
}

export const awards: Award[] = [
  {
    id: "aws-ccp",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2025",
    category: "certification",
    credentialUrl: "https://www.credly.com/badges/placeholder-aws-ccp",
    description: "Valid 2025–2028. Validates foundational AWS cloud concepts, security, architecture, and pricing.",
  },
  {
    id: "databricks-genai",
    title: "Generative AI Fundamentals",
    issuer: "Databricks",
    date: "2025",
    category: "certification",
    credentialUrl: "https://credentials.databricks.com/placeholder-genai",
    description: "Valid 2025–2027. Covers LLM foundations, RAG, fine-tuning, and responsible AI practices.",
  },
  {
    id: "cisco-python",
    title: "Python Essentials 1 & 2",
    issuer: "Cisco Networking Academy",
    date: "2025",
    category: "certification",
    credentialUrl: "https://www.credly.com/badges/placeholder-cisco-python",
    description: "Validates Python programming fundamentals and object-oriented concepts.",
  },
  {
    id: "hackathon-placeholder-1",
    title: "Placeholder: Hackathon Award",
    issuer: "Hackathon Organizer",
    date: "2025",
    category: "hackathon",
    description: "Add your hackathon achievement here.",
  },
  {
    id: "scholarship-placeholder",
    title: "Placeholder: Scholarship or Grant",
    issuer: "Issuing Organization",
    date: "2024",
    category: "scholarship",
    description: "Add scholarship or fellowship details here.",
  },
  {
    id: "speaking-placeholder",
    title: "Placeholder: Speaking Engagement",
    issuer: "Conference / Meetup Name",
    date: "2025",
    category: "speaking",
    description: "Add talk title, event, and description here.",
  },
];
