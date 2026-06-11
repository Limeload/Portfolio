export interface Hobby {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export const hobbies: Hobby[] = [
  {
    id: "travel",
    name: "Travel",
    emoji: "✈️",
    description: "Exploring new cities and cultures — Singapore shaped how I think about design and density.",
  },
  {
    id: "reading",
    name: "Reading",
    emoji: "📚",
    description: "Equal parts technical books (PRML, Designing Data-Intensive Applications) and fiction.",
  },
  {
    id: "fitness",
    name: "Fitness",
    emoji: "🏋️",
    description: "Morning workouts keep me sharp — consistency in the gym mirrors consistency in code.",
  },
  {
    id: "art",
    name: "Art & Design",
    emoji: "🎨",
    description: "Sketching and digital illustration — the same eye for aesthetics shows up in my UIs.",
  },
  {
    id: "volunteering",
    name: "Volunteering",
    emoji: "🤝",
    description: "Chicago community events and tech mentorship for underrepresented folks in STEM.",
  },
];
