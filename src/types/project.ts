export type ProjectStatus = "In Progress" | "Completed" | "Live" | "Team Project";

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
    admin?: string;
  };
  contributors?: {
    name: string;
    role: string;
    github?: string;
  }[];
};