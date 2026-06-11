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
    validity: "Mar 2025",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
  },
  {
    title: "Academy Accreditation — Generative AI Fundamentals",
    issuer: "Databricks",
    validity: "Apr 2025",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
  },
  {
    title: "Academy Accreditation — Databricks Fundamentals",
    issuer: "Databricks",
    validity: "Mar 2025",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
  },
  {
    title: "Academy Accreditation — Databricks Lakehouse Fundamentals",
    issuer: "Databricks",
    validity: "Mar 2025",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
  },
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    validity: "Mar 2025",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
  },
  {
    title: "Linux Unhatched",
    issuer: "Cisco Networking Academy",
    validity: "Dec 2024",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
  },
  {
    title: "Developing AI Applications with Python and Flask",
    issuer: "Coursera / IBM",
    validity: "Sep 2023",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
  },
  {
    title: "JP Morgan Software Engineering Job Simulation",
    issuer: "Forage",
    validity: "Oct 2023",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
  },
  {
    title: "Intro to OOP with Java I",
    issuer: "edX",
    validity: "Mar 2025",
    credentialUrl: "https://www.linkedin.com/in/shraddharaom",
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
    school: "Raffles College of Higher Education",
    program: "B.A. (Hons)",
    period: "2017 – 2018",
    location: "Singapore",
  },
  {
    school: "Bachelor of Commerce",
    program: "",
    period: "2013 – 2016",
    location: "Hyderabad, India",
  },
];
