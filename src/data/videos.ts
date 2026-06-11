export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  date: string;
  tags?: string[];
}

export const videos: Video[] = [
  {
    id: "video-1",
    youtubeId: "PLACEHOLDER_VIDEO_ID_1",
    title: "Building a Churn Prediction Pipeline — End to End",
    description:
      "A walkthrough of building the Bank/Telco churn ensemble system from data ingestion through FastAPI deployment.",
    date: "2025-03-01",
    tags: ["ML", "FastAPI", "Docker"],
  },
  {
    id: "video-2",
    youtubeId: "PLACEHOLDER_VIDEO_ID_2",
    title: "Brain Tumor Classification: Transfer Learning Deep Dive",
    description:
      "Hands-on session covering Xception fine-tuning, class balancing, and Streamlit dashboard integration.",
    date: "2025-01-15",
    tags: ["Deep Learning", "TensorFlow", "Medical AI"],
  },
  {
    id: "video-3",
    youtubeId: "PLACEHOLDER_VIDEO_ID_3",
    title: "LangChain Agents + Thompson Sampling for Feed Ranking",
    description:
      "Exploring how exploration strategies prevent filter bubbles in the X Recommendation Engine.",
    date: "2024-11-20",
    tags: ["LangChain", "LLM", "Recommendation Systems"],
  },
];
