export interface Tweet {
  id: string;
  tweetId: string;
  text: string;
  date: string;
  likes?: number;
  retweets?: number;
}

// Fallback static tweets — replace tweetId with real IDs from your X account
export const tweets: Tweet[] = [
  {
    id: "tweet-1",
    tweetId: "PLACEHOLDER_TWEET_ID_1",
    text: "🚀 Just shipped the X Recommendation Engine — a full-stack 4-stage ranking pipeline with Thompson Sampling to fight filter bubbles. Built with FastAPI + LangChain + Next.js. Thread on what I learned 🧵",
    date: "2025-03-01",
    likes: 0,
    retweets: 0,
  },
  {
    id: "tweet-2",
    tweetId: "PLACEHOLDER_TWEET_ID_2",
    text: "98.9% accuracy on brain tumor MRI classification using Xception transfer learning. Two-phase fine-tuning matters more than people realize. Details in the repo 👇",
    date: "2025-01-10",
    likes: 0,
    retweets: 0,
  },
  {
    id: "tweet-3",
    tweetId: "PLACEHOLDER_TWEET_ID_3",
    text: "Hot take: building with Claude Code > writing boilerplate. Used it to scaffold the entire FastAPI + Docker stack for my churn prediction system in an afternoon. The key is breaking tasks into sub-components.",
    date: "2024-12-20",
    likes: 0,
    retweets: 0,
  },
];

export const xHandle = "@yourhandle"; // Replace with your real X handle
