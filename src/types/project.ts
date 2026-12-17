export type ProjectStatus = "In Progress" | "Completed" | "Live";

export type Project = {
  status: ProjectStatus;
  title: string;
  description: string;
  stack: string[];
  keyFeatures: string[];
  purpose: string;
  links: {
    github: string;
    liveDemo?: string;
  };
};