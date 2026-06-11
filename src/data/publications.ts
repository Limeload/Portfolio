export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: number;
  link?: string;
  abstract: string;
  type: "paper" | "preprint" | "article";
}

export const publications: Publication[] = [
  {
    id: "pub-placeholder-1",
    title: "Placeholder: Your Publication Title Here",
    venue: "Conference / Journal Name",
    year: 2025,
    link: "",
    abstract:
      "Add your abstract here. Describe the problem, approach, and key contributions of your work.",
    type: "paper",
  },
  {
    id: "pub-placeholder-2",
    title: "Placeholder: Another Publication",
    venue: "Workshop / Symposium Name",
    year: 2024,
    link: "",
    abstract: "Add your abstract here.",
    type: "preprint",
  },
];
