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
    id: "aws-restart",
    title: "AWS re/Start Graduate",
    issuer: "Amazon Web Services",
    date: "Mar 2025",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Full-time program covering EC2, S3, IAM, VPC, Lambda, CloudFormation, RDS, Route 53, Linux, Python, and Shell scripting.",
  },
  {
    id: "databricks-genai",
    title: "Generative AI Fundamentals",
    issuer: "Databricks",
    date: "Apr 2025",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Covers LLM foundations, RAG pipelines, fine-tuning strategies, and responsible AI practices on the Databricks platform.",
  },
  {
    id: "databricks-fundamentals",
    title: "Databricks Fundamentals",
    issuer: "Databricks",
    date: "Mar 2025",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Core Databricks platform skills: notebooks, clusters, Delta Lake, and data engineering workflows.",
  },
  {
    id: "databricks-lakehouse",
    title: "Databricks Lakehouse Fundamentals",
    issuer: "Databricks",
    date: "Mar 2025",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Lakehouse architecture, Unity Catalog, Delta sharing, and governance best practices.",
  },
  {
    id: "cisco-python",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "Mar 2025",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Python programming fundamentals — data types, control flow, functions, and OOP basics.",
  },
  {
    id: "cisco-linux",
    title: "Linux Unhatched",
    issuer: "Cisco Networking Academy",
    date: "Dec 2024",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Linux command-line fundamentals: file system navigation, permissions, and basic shell scripting.",
  },
  {
    id: "ibm-flask",
    title: "Developing AI Applications with Python and Flask",
    issuer: "Coursera / IBM",
    date: "Sep 2023",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Building and deploying AI-powered web applications using Flask and IBM Watson APIs.",
  },
  {
    id: "jpmorgan-sim",
    title: "Software Engineering Job Simulation",
    issuer: "J.P. Morgan / Forage",
    date: "Oct 2023",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Financial data visualization and JPMorgan's Perspective library in a simulated engineering environment.",
  },
  {
    id: "edx-java",
    title: "Intro to OOP with Java I",
    issuer: "edX",
    date: "Mar 2025",
    category: "certification",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
    description: "Object-oriented design principles: classes, inheritance, polymorphism, and encapsulation in Java.",
  },
];
