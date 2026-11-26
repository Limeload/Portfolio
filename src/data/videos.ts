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
    title: "Figma Prototype Walkthrough — Trust Patterns for Private AI",
    description:
      "A screen-recorded walkthrough of the trust patterns design system: component architecture, variable token structure, and how the approval ledger interaction was prototyped.",
    date: "2025-04-01",
    tags: ["Figma", "Design Systems", "AI Product Design"],
  },
  {
    id: "video-2",
    youtubeId: "PLACEHOLDER_VIDEO_ID_2",
    title: "UX Research Process — Permit Review Inbox",
    description:
      "A process breakdown of the Chicago permit UX research project: interview synthesis, journey mapping, and how research findings drove the status model redesign.",
    date: "2025-02-15",
    tags: ["UX Research", "Journey Mapping", "Civic Design"],
  },
  {
    id: "video-3",
    youtubeId: "PLACEHOLDER_VIDEO_ID_3",
    title: "Accessibility Deep Dive — WCAG 2.2 Audit in Practice",
    description:
      "Live screen-reader testing session on the parent/teacher learning report — showing how VoiceOver and keyboard navigation informed the redesign.",
    date: "2025-01-10",
    tags: ["Accessibility", "WCAG 2.2", "Screen Reader"],
  },
];
