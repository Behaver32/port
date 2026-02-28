export interface ProjectItem {
  id: string;
  title: string;
  category: "Web" | "Motion" | "UI";
  role: string;
  description: string;
  tags: string[];
  image: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "editorial-studio",
    title: "Editorial Studio",
    category: "Web",
    role: "Lead Developer",
    description: "A narrative-led website with immersive page transitions and dynamic CMS blocks.",
    tags: ["Next.js", "ISR", "Sanity"],
    image: "/images/projects/project-editorial.svg",
  },
  {
    id: "kinetic-commerce",
    title: "Kinetic Commerce",
    category: "Motion",
    role: "Motion Engineer",
    description: "High-conversion product storytelling with scroll-tied interactions and smart checkout UX.",
    tags: ["Motion", "A/B Testing", "UX"],
    image: "/images/projects/project-commerce.svg",
  },
  {
    id: "atelier-identity",
    title: "Atelier Identity",
    category: "UI",
    role: "UI Systems",
    description: "A design system-driven brand platform balancing precision components and flexible theming.",
    tags: ["Design Tokens", "Storybook", "Figma"],
    image: "/images/projects/project-dashboard.svg",
  },
  {
    id: "pulse-launch",
    title: "Pulse Launch",
    category: "Motion",
    role: "Creative Developer",
    description: "Launch microsite with live motion scenes, accelerated image pipelines, and interactive typography.",
    tags: ["Canvas", "Web Performance", "Micro-interactions"],
    image: "/images/projects/project-motion.svg",
  },
];

export const PROJECT_FILTERS = ["All", "Web", "Motion", "UI"] as const;

