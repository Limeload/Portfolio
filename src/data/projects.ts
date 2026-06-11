export type ProjectCategory = "AI-ML" | "Full-Stack" | "LLM";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  lessonsLearned: string[];
  category: ProjectCategory[];
  tech: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "x-recommendation-engine",
    title: "X Recommendation Engine",
    tagline: "Full-stack personalized feed ranking inspired by X's open-sourced algorithm",
    description:
      "A production-grade recommendation system that replicates X's (Twitter's) open-sourced ranking algorithm with a 4-stage pipeline, agentic LangChain simulation, and a live weight-tuning dashboard.",
    bullets: [
      "4-stage ranking pipeline: candidate generation → feature extraction → re-ranking → explainability layer.",
      "Agentic LangChain simulation layer with LLM personas that behave as diverse user archetypes.",
      "Exploration strategies (Thompson Sampling, UCB, ε-Greedy) baked into the ranking loop to prevent filter bubbles.",
      "Live personalization dashboard lets users tune feature weights and see per-tweet score breakdowns in real time.",
      "FastAPI backend deployed on Render; Next.js frontend deployed on Vercel.",
    ],
    lessonsLearned: [
      "Balancing exploitation vs. exploration in ranking is a fundamentally different problem from pure relevance maximization.",
      "LangChain agent abstractions simplified persona simulation but required careful prompt engineering for diversity.",
      "Decoupled frontend/backend deployment (Vercel + Render) introduced CORS edge cases worth handling early.",
    ],
    category: ["AI-ML", "LLM", "Full-Stack"],
    tech: ["Python", "FastAPI", "LangChain", "Next.js", "TypeScript", "Thompson Sampling"],
    githubUrl: "https://github.com/Limeload",
    demoUrl: "",
    image: "/projects/x-recommendation.png",
    featured: true,
  },
  {
    id: "customer-churn-prediction",
    title: "Customer Churn Prediction Model",
    tagline: "Ensemble ML system with LLM-powered retention insights for Bank & Telco domains",
    description:
      "A two-domain churn prediction system with an ensemble of up to 7 models, LLM-generated plain-English risk explanations, retention email drafts, and a fully Dockerized one-click deployment.",
    bullets: [
      "Dual-domain support (Banking & Telecom) with domain-specific feature engineering pipelines.",
      "Ensemble of up to 7 classifiers (XGBoost, Random Forest, LightGBM, etc.) with stacking meta-learner.",
      "FastAPI backend on Render loads models from Hugging Face Hub at startup — no large binary in the repo.",
      "GPT-4o and Groq Llama 3.3 generate plain-English risk explanations and personalized retention emails per customer.",
      "Decoupled Flask UI on Vercel; entire stack ships as a single `docker-compose up` command.",
    ],
    lessonsLearned: [
      "Model-hub loading pattern (Hugging Face Hub) is cleaner than bundling pickles in Docker images for production.",
      "Prompt chaining for structured LLM output (JSON schema enforcement) reduced hallucination rate significantly.",
      "Class imbalance in churn datasets requires both SMOTE and threshold tuning — neither alone is sufficient.",
    ],
    category: ["AI-ML", "LLM", "Full-Stack"],
    tech: ["Python", "scikit-learn", "XGBoost", "FastAPI", "Flask", "GPT-4o", "Groq Llama 3.3", "Docker"],
    githubUrl: "https://github.com/Limeload",
    demoUrl: "",
    image: "/projects/churn-prediction.png",
    featured: true,
  },
  {
    id: "brain-tumor-classification",
    title: "Brain Tumor Classification",
    tagline: "98%+ accurate neural network with multimodal LLM scan explanations and diagnostic reports",
    description:
      "A two-model system (Xception transfer learning + custom CNN) achieving 98%+/99%+ accuracy across four tumor categories, with a Streamlit dashboard for side-by-side comparison and Gemini-powered diagnostic reports.",
    bullets: [
      "Xception (transfer learning) and custom CNN trained independently; both exceed 98% accuracy on MRI scan classification.",
      "Four-class tumor classification: glioma, meningioma, pituitary, and no tumor.",
      "Two-phase fine-tuning: frozen base layers first, then end-to-end fine-tuning with lower LR and augmentation.",
      "Class balancing via augmentation + weighted loss to handle the naturally skewed medical dataset.",
      "Side-by-side model comparison dashboard in Streamlit; Gemini 1.5 Flash explains scan findings in natural language.",
      "Automated diagnostic report generation with confidence scores and differential notes exported as PDF.",
    ],
    lessonsLearned: [
      "Two-phase fine-tuning is essential for transfer learning on medical imagery — full fine-tuning from scratch degrades performance.",
      "Multimodal LLM explanations need a structured prompt template; free-form medical text generation risks hallucination.",
      "Streamlit is surprisingly capable for ML dashboards when the audience is non-engineers.",
    ],
    category: ["AI-ML", "LLM"],
    tech: ["Python", "TensorFlow/Keras", "Xception", "CNN", "Streamlit", "Gemini 1.5 Flash"],
    githubUrl: "https://github.com/Limeload",
    demoUrl: "",
    image: "/projects/brain-tumor.png",
    featured: true,
  },
];
