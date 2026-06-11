export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript"],
  },
  {
    category: "ML / AI Frameworks",
    skills: [
      "TensorFlow/Keras",
      "scikit-learn",
      "XGBoost",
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
    ],
  },
  {
    category: "LLMs & AI APIs",
    skills: [
      "OpenAI GPT-4o",
      "Groq Llama 3.3",
      "Google Gemini 1.5 Flash",
      "Hugging Face",
    ],
  },
  {
    category: "DevOps & Cloud",
    skills: ["Docker", "Vercel", "Render", "Hugging Face Hub"],
  },
];

export const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    validity: "2025–2028",
    credentialUrl: "https://www.credly.com/badges/placeholder-aws-ccp",
  },
  {
    title: "Generative AI Fundamentals",
    issuer: "Databricks",
    validity: "2025–2027",
    credentialUrl: "https://credentials.databricks.com/placeholder-genai",
  },
  {
    title: "Python Essentials",
    issuer: "Cisco",
    validity: "2025",
    credentialUrl: "https://www.credly.com/badges/placeholder-cisco-python",
  },
];

export const education = [
  {
    school: "Per Scholas Chicago",
    program: "AWS re/Start Program",
    period: "Mar 2025",
    location: "Chicago, IL",
  },
  {
    school: "Flatiron School",
    program: "Software Engineering Bootcamp",
    period: "Mar 2023",
    location: "Chicago, IL",
  },
  {
    school: "Raffles College of Higher Education",
    program: "B.A. (Hons)",
    period: "Jun 2018",
    location: "Singapore",
  },
];
