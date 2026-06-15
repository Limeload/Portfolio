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
    githubUrl: "https://github.com/Limeload/x-recommendation-engine",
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
    githubUrl: "https://github.com/Limeload/customer-churn-prediction",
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
    githubUrl: "https://github.com/Limeload/brain-tumor-classification",
    demoUrl: "",
    image: "/projects/brain-tumor.png",
    featured: true,
  },
  {
    id: "discord-clone",
    title: "Discord Clone",
    tagline: "Full-stack real-time chat app with WebSocket-powered channels, user authentication, and a sleek React UI",
    description: "A full-stack Discord clone featuring real-time messaging with WebSockets, Clerk authentication, and a polished React frontend.",
    bullets: [
      "Real-time messaging with WebSocket channels for instant communication.",
      "Convex backend for efficient data management and real-time updates.",
      "Clerk authentication for secure user registration and login.",
      "Polished React frontend with responsive design.",
      "Dockerized backend and frontend for easy deployment.",
    ],
    lessonsLearned: [
      "WebSocket implementation for real-time features requires careful handling of connection states.",
      "Dockerizing the application streamlines deployment and environment consistency.",
      "Clerk's authentication service simplifies user management but requires attention to security best practices.",
    ],
    category: ["LLM", "Full-Stack"],
    tech: ["React", "Node.js", "Express", "WebSocket", "Clerk", "Docker"],
    githubUrl: "https://github.com/Limeload/discord-clone",
    demoUrl: "",
    image: "/projects/discord-clone.png",
    featured: true,
  },
  {
    id: "ai-coding-agent",
    title: "AI Coding Agent",
    tagline: "an autonomous coding agent that can understand natural language prompts, generate code, and execute it in a safe sandbox environment",
    description: "A full-stack AI coding agent that leverages LLMs to understand natural language prompts, generate code, and execute it safely in a sandbox environment.",
    bullets: [
      "Natural language understanding with LLMs to interpret user prompts and generate relevant code snippets.",
      "Safe code execution in a sandbox environment to prevent security risks.",
      "Integration with popular code editors for seamless user experience.",
      "Support for multiple programming languages based on user preference.",
      "Continuous learning from user interactions to improve code generation accuracy.",
    ],
    lessonsLearned: [
      "LLMs can significantly enhance coding productivity but require careful prompt engineering.",
      "Sandboxed execution is crucial for security when running generated code.",
      "Integration with code editors improves user experience and adoption.",
    ],
    category: ["LLM", "Full-Stack"],
    tech: ["Python", "JavaScript", "Node.js", "React", "LLMs", "Docker"],
    githubUrl: "https://github.com/Limeload/ai-coding-agent",
    demoUrl: "",
    image: "/projects/ai-coding-agent.png",
    featured: true,
  },
  {
    id: "image-diffusion-web-app",
    title: "Image Diffusion Web App",
    tagline: "interactive web application that allows users to generate and manipulate images using diffusion models, with real-time previews and customizable parameters",
    description: "A full-stack web application that enables users to generate and manipulate images using diffusion models, providing real-time previews and customizable parameters for a personalized experience.",
    bullets: [
      "Real-time image generation using diffusion models.",
      "Customizable parameters for personalized image creation.",
      "Interactive web interface for easy manipulation of images.",
      "Responsive design for seamless experience across devices.",
      "Integration with cloud storage for saving and sharing images.",
    ],
    lessonsLearned: [
      "Understanding diffusion models and their applications in image generation.",
      "Implementing real-time previews requires efficient state management.",
      "User experience is crucial for interactive web applications.",
    ],
    category: ["LLM", "Full-Stack"],
    tech: ["Python", "JavaScript", "Node.js", "React", "LLMs", "Docker"],
    githubUrl: "https://github.com/Limeload/image-diffusion",
    demoUrl: "",
    image: "/projects/image-diffusion-web-app.png",
    featured: true,
  },
  {
    id: "querymori",
    title: "querymori - mcp for databases",
    tagline: "An LLM-powered agent that translates natural language queries into SQL, executes them against a database, and returns results in an easy-to-understand format.",
    description: "A full-stack application that serves as a middle layer between users and databases, allowing users to interact with their data using natural language queries. The system uses LLMs to interpret user queries, generate SQL commands, execute them securely, and present the results in a user-friendly format.",
    bullets: [
      "Natural language query interpretation using LLMs to generate accurate SQL commands.",
      "Secure execution of SQL commands to prevent SQL injection and other security risks.",
      "User-friendly result presentation with options for data visualization.",
      "Support for multiple database types (e.g., MySQL, PostgreSQL, SQLite).",
      "Continuous learning from user interactions to improve query interpretation accuracy.",
    ],
    lessonsLearned: [
      "LLMs can significantly enhance database query capabilities but require careful prompt engineering.",
      "Secure execution of SQL commands is crucial to prevent SQL injection and other security risks.",
      "User-friendly result presentation improves the overall user experience.",
    ],
    category: ["LLM", "Full-Stack"],
    tech: ["Python", "JavaScript", "Node.js", "React", "LLMs", "Docker"],
    githubUrl: "https://github.com/Limeload/querymori-mcp",
    demoUrl: "",
    image: "/projects/querymori.png",
    featured: true,
  },
  {
    id: "ai-answering-system",
    title: "AI Answering System",
    tagline: "An AI-powered system that provides accurate and context-aware answers to user queries.",
    description: "A full-stack application that leverages LLMs to understand user queries and provide accurate, context-aware answers. The system integrates with various data sources to deliver comprehensive responses.",
    bullets: [
      "Context-aware query interpretation using LLMs.",
      "Integration with multiple data sources for comprehensive answers.",
      "User-friendly interface for easy interaction.",
      "Continuous learning from user interactions to improve answer accuracy.",
    ],
    lessonsLearned: [
      "LLMs can significantly enhance query answering capabilities but require careful prompt engineering.",
      "Integration with multiple data sources improves the comprehensiveness of answers.",
      "User-friendly interfaces are crucial for effective interaction with AI systems.",
    ],
    category: ["LLM", "Full-Stack"],
    tech: ["Python", "JavaScript", "Node.js", "React", "LLMs", "Docker"],
    githubUrl: "https://github.com/Limeload/ai-answering-system",
    demoUrl: "",
    image: "/projects/ai-answering-system.png",
    featured: true,
  },
  {
    id: "agent-workflow-automation",
    title: "Agent Workflow Automation",
    tagline: "Automating workflows using AI agents for increased efficiency.",
    description: "A full-stack application that leverages AI agents to automate repetitive tasks and streamline workflows. The system integrates with various tools and platforms to provide seamless automation.",
    bullets: [
      "AI-powered agents for task automation.",
      "Integration with multiple tools and platforms.",
      "User-friendly interface for managing automation workflows.",
      "Continuous learning from user interactions to improve automation efficiency.",
    ],
    lessonsLearned: [
      "AI agents can significantly enhance workflow automation but require careful design and integration.",
      "Integration with multiple tools and platforms improves the overall efficiency of automation.",
      "User-friendly interfaces are crucial for effective management of automation workflows.",
    ],
    category: ["LLM", "Full-Stack"],
    tech: ["Python", "JavaScript", "Node.js", "React", "LLMs", "Docker"],
    githubUrl: "https://github.com/Limeload/agent-workflow-automation",
    demoUrl: "",
    image: "/projects/agent-workflow-automation.png",
    featured: true,
  },
  {
    id: "computer-vision-app",
    title: "Computer Vision App",
    tagline: "A computer vision application that leverages AI to analyze and interpret visual data.",
    description: "A full-stack application that uses computer vision techniques to analyze and interpret visual data. The system integrates with various data sources to provide comprehensive insights.",
    bullets: [
      "AI-powered computer vision for image and video analysis.",
      "Integration with multiple data sources for comprehensive insights.",
      "User-friendly interface for easy interaction.",
      "Continuous learning from user interactions to improve analysis accuracy.",
    ],
    lessonsLearned: [
      "Computer vision techniques can provide valuable insights but require careful data preprocessing.",
      "Integration with multiple data sources improves the comprehensiveness of analysis.",
      "User-friendly interfaces are crucial for effective interaction with AI systems.",
    ],
    category: ["AI-ML", "Full-Stack"],
    tech: ["Python", "JavaScript", "Node.js", "React", "LLMs", "Docker"],
    githubUrl: "https://github.com/Limeload/computer-vision-app",
    demoUrl: "",
    image: "/projects/computer-vision-app.png",
    featured: true,
  },
  {
    id: "nlp-text-analysis",
    title: "NLP Text Analysis",
    tagline: "An NLP application that analyzes and interprets textual data using AI techniques.",
    description: "A full-stack application that leverages NLP techniques to analyze and interpret textual data. The system integrates with various data sources to provide comprehensive insights.",
    bullets: [
      "AI-powered NLP for text analysis and interpretation.",
      "Integration with multiple data sources for comprehensive insights.",
      "User-friendly interface for easy interaction.",
      "Continuous learning from user interactions to improve analysis accuracy.",
    ],
    lessonsLearned: [
      "NLP techniques can provide valuable insights but require careful data preprocessing.",
      "Integration with multiple data sources improves the comprehensiveness of analysis.",
      "User-friendly interfaces are crucial for effective interaction with AI systems.",
    ],
    category: ["AI-ML", "Full-Stack"],
    tech: ["Python", "JavaScript", "Node.js", "React", "LLMs", "Docker"],
    githubUrl: "https://github.com/Limeload/nlp-text-analysis",
    demoUrl: "",
    image: "/projects/nlp-text-analysis.png",
    featured: true,
  },
  {id: "ai-ml-research", title: "AI/ML Research",
   tagline: "A collection of AI/ML research projects and experiments.",
   description: "A repository of various AI/ML research projects and experiments, showcasing different techniques and methodologies in the field of artificial intelligence and machine learning.",
   bullets: [
    "Exploration of various AI/ML algorithms and techniques.",
    "Implementation of research experiments and prototypes.",
    "Documentation of findings and insights from research activities."
  ],
  lessonsLearned: [
    "Research in AI/ML requires continuous learning and adaptation to new techniques.",
    "Experimentation is key to understanding the strengths and limitations of different algorithms.",
    "Collaboration and knowledge sharing enhance the research process."
  ],
  category: ["AI-ML"],
  tech: ["Python", "TensorFlow", "PyTorch", "scikit-learn"],
  githubUrl: "https://github.com/Limeload/ai-ml-research",
  demoUrl: "",
  image: "/projects/ai-ml-research.png",
  featured: true
}
];
