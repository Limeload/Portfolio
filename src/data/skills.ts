export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "Java", "Shell / Bash"],
  },
  {
    category: "ML / AI Frameworks",
    skills: [
      "TensorFlow/Keras",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "LangChain",
    ],
  },
  {
    category: "Web Frameworks",
    skills: [
      "FastAPI",
      "Flask",
      "Next.js",
      "React Native",
      "Streamlit",
      "Apollo GraphQL",
    ],
  },
  {
    category: "Algorithms & Techniques",
    skills: [
      "Xception",
      "CNN",
      "Transfer Learning",
      "Thompson Sampling",
      "UCB",
      "ε-Greedy",
      "SMOTE",
      "RAG",
    ],
  },
  {
    category: "LLMs & AI APIs",
    skills: [
      "OpenAI GPT-4o",
      "Groq Llama 3.3",
      "Google Gemini 1.5 Flash",
      "Hugging Face",
      "Databricks",
    ],
  },
  {
    category: "DevOps & Cloud",
    skills: [
      "AWS EC2", "AWS S3", "AWS IAM", "AWS Lambda",
      "AWS VPC", "AWS RDS", "AWS CloudFormation", "AWS Route 53",
      "Docker", "Linux", "Vercel", "Render", "Hugging Face Hub",
    ],
  },
];

export const certifications = [
  {
    title: "AWS re/Start Graduate",
    issuer: "Amazon Web Services",
    issueDate: "Mar 2025",
    credentialUrl: "https://www.credly.com/badges/3c8a6c3e-2206-42a2-82b1-1a9f389c0483/linked_in_profile",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issueDate: "Mar 2025",
    credentialUrl: "https://www.credly.com/badges/2ff984b9-035c-475c-b79c-7a3b86ec532d/linked_in_profile",
  },
  {
    title: "Academy Accreditation — Generative AI Fundamentals",
    issuer: "Databricks",
    issueDate: "Apr 2025",
    credentialUrl: "https://credentials.databricks.com/bbaabee0-b2bd-4a0f-a067-745265c21663#acc.l4JhoN3Q",
  },
  {
    title: "Academy Accreditation — Databricks Fundamentals",
    issuer: "Databricks",
    issueDate: "Mar 2025",
    credentialUrl: "https://credentials.databricks.com/09b482cb-0f2e-4d7e-ad5b-738e46164ff6#acc.xaYjnUCu",
  },
  {
    title: "Academy Accreditation — Databricks Lakehouse Fundamentals",
    issuer: "Databricks",
    issueDate: "Mar 2025",
    credentialUrl: "https://credentials.databricks.com/c86abf2c-a129-48cf-8a42-aca748df3682#acc.9H6zaAfE",
  },
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    issueDate: "Mar 2025",
    credentialUrl: "https://www.credly.com/badges/a6b54973-8b0e-4f22-9ad0-3d343b2f50bb/linked_in_profile",
  },
  {
    title: "Linux Unhatched",
    issuer: "Cisco Networking Academy",
    issueDate: "Dec 2024",
    credentialUrl: "https://www.credly.com/badges/927e9f29-9c73-43bd-ad74-f264229a898f/linked_in_profile",
  },
  {
    title: "Developing AI Applications with Python and Flask",
    issuer: "Coursera / IBM",
    issueDate: "Sep 2023",
    credentialUrl: "https://www.coursera.org/account/accomplishments/certificate/AW2F7FEMBHAF",
  },
  {
    title: "JP Morgan Software Engineering Job Simulation",
    issuer: "Forage",
    issueDate: "Oct 2023",
    credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/R5iK7HMxJGBgaSbvk_J.P.%20Morgan_gDao49w8hdHAQka7p_1698263689002_completion_certificate.pdf",
  },
  {
    title: "JP Morgan Software Engineering lite Job Simulation",
    issuer: "Cisco Networking Academy",
    issueDate: "Oct 2023",
    credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/Wb4yEmHvZrC2qxiyX_JPMorgan%20Chase%20&%20Co._gDao49w8hdHAQka7p_1697491435941_completion_certificate.pdf",
  },
  {
    title: "Intro to OOP with Java I",
    issuer: "edX",
    issueDate: "Mar 2025",
    credentialUrl: "https://courses.edx.org/certificates/0383ecb6124a4d71a450536d887e7218",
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
