export type AgentTool = "Claude Code" | "Cursor" | "GitHub Copilot" | "Aider" | "Devin";

export interface AgentSession {
  id: string;
  title: string;
  tool: AgentTool;
  toolVersion?: string;
  whatWasBuilt: string;
  takeaways: string[];
  repoUrl?: string;
  recordingUrl?: string;
  date: string;
  duration?: string;
}

export const agentSessions: AgentSession[] = [
  {
    id: "session-churn-claude",
    title: "Building the Churn Prediction Pipeline with Claude Code",
    tool: "Claude Code",
    whatWasBuilt:
      "Complete FastAPI backend + Hugging Face Hub model loader for the Customer Churn Prediction system — from scaffolding to Docker deployment.",
    takeaways: [
      "Claude Code handles boilerplate (FastAPI routes, Pydantic models, Dockerfiles) faster than manual coding.",
      "Iterative prompting works better than one-shot — break the task into sub-components.",
      "Always review generated Dockerfiles for security (non-root user, minimal base image).",
    ],
    repoUrl: "https://github.com/Limeload",
    date: "2025-02-10",
    duration: "~3 hours",
  },
  {
    id: "session-recommendation-cursor",
    title: "Pair-Programming the Recommendation Engine with Cursor",
    tool: "Cursor",
    whatWasBuilt:
      "LangChain simulation layer with LLM personas and exploration strategy integration (Thompson Sampling, UCB, ε-Greedy) for the X Recommendation Engine.",
    takeaways: [
      "Cursor's codebase-wide context is invaluable for refactoring across multiple files simultaneously.",
      "GPT-4-level reasoning in the editor catches logical bugs in probability calculations early.",
      "Tab completion inside complex lambda chains saves significant time.",
    ],
    repoUrl: "https://github.com/Limeload",
    date: "2025-01-22",
    duration: "~4 hours",
  },
  {
    id: "session-brain-tumor-copilot",
    title: "Fine-Tuning Xception for Brain Tumor Classification with Copilot",
    tool: "GitHub Copilot",
    whatWasBuilt:
      "Two-phase fine-tuning pipeline with custom augmentation layers, class balancing, and evaluation reporting.",
    takeaways: [
      "Copilot excels at filling in repetitive TensorFlow/Keras boilerplate (callbacks, metrics, layer configs).",
      "Suggestion quality improves dramatically when you write detailed docstrings before the function body.",
      "Still need domain knowledge — Copilot suggested incorrect class weight calculation for multi-class imbalance.",
    ],
    repoUrl: "https://github.com/Limeload",
    date: "2024-12-05",
    duration: "~2.5 hours",
  },
];
