import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    status: "Live",
    title: "Agro Farm Management",
    description:
      "A farm management platform that allows agricultural businesses to manage products, gallery content, and farm information through a secure admin dashboard.",
    stack: [
      "Laravel 13",
      "PHP",
      "Filament",
      "Tailwind CSS",
      "MySQL",
      "Spatie MediaLibrary",
      "Docker",
    ],
    keyFeatures: [
      "Admin dashboard",
      "Product management",
      "Gallery management",
      "Role-based access control",
      "Media optimization",
      "SEO-friendly public pages",
    ],
    purpose:
      "Built to design a complete business management system with Laravel architecture, relational database design, authorization, and content management workflows.",
    links: {
      github: "https://github.com/ShishirAdhikari12/agro-farm-management",
      liveDemo: "https://sirjanshil-agro-farm.onrender.com/",
      admin: "https://sirjanshil-agro-farm.onrender.com/admin",
    },
  },
  {
    status: "In Progress",
    title: "KinmelHub",
    description:
      "A multivendor marketplace where vendors can manage products, customers can place orders, and administrators oversee the platform.",
    stack: [
      "Laravel 13.29.0",
      "React",
      "TypeScript",
      "Breeze",
      "daisyUI",
    ],
    keyFeatures: [
      "Multi-vendor product management",
      "Order management",
      "Role-based access",
      "Media uploads",
      "eSewa payment integration (planned)",
    ],
    purpose:
      "Built to explore scalable marketplace architecture, payment integration, and modular Laravel development.",
    links: {
      github: "https://github.com/ShishirAdhikari12/kinmelhub-marketplace",
    },
  },
  {
    status: "Live",
    title: "TaskFlow",
    description:
      "A task management application for organizing work with authentication, image uploads, pagination, and a responsive interface.",
    stack: [
      "Laravel 13.25",
      "React",
      "TypeScript",
      "Inertia.js",
      "Tailwind CSS",
      "MySQL",
      "Docker",
    ],
    keyFeatures: [
      "Task CRUD",
      "Pagination",
      "Image uploads",
      "Dark mode preference",
      "Docker-based development",
    ],
    purpose:
      "Built to demonstrate clean CRUD architecture, backend organization, and a polished user experience.",
    links: {
      github: "https://github.com/ShishirAdhikari12/project-management",
      liveDemo: "https://taskflow-vmo6.onrender.com/",
    },
  },
  {
    status: "Live",
    title: "MediumClone",
    description:
      "A Medium-inspired publishing platform with articles, categories, user profiles, scheduled publishing, and social interactions.",
    stack: [
      "Laravel 12.50",
      "React",
      "TypeScript",
      "Inertia.js",
      "Tailwind CSS",
      "Spatie MediaLibrary",
      "Spatie Sluggable",
      "Cloudinary",
    ],
    keyFeatures: [
      "Article publishing",
      "Categories and tags",
      "Scheduled publishing",
      "Claps",
      "Follow/unfollow users",
      "Profile customization",
    ],
    purpose:
      "Built to practice advanced Laravel features including media management, content workflows, and user engagement.",
    links: {
      github: "https://github.com/ShishirAdhikari12/MediumClone",
      liveDemo: "https://medium-clone1829.onrender.com/",
    },
  },
  {
    status: "Team Project",
    title: "Inventory Management System",
    description:
      "A collaborative inventory management system for managing products, suppliers, inventory, and stock movement with an administrative dashboard.",
    stack: [
      "Laravel 12",
      "React",
      "TypeScript",
      "Inertia.js",
      "Tailwind CSS",
      "MySQL",
    ],
    keyFeatures: [
      "Product management",
      "Supplier management",
      "Inventory tracking",
      "Dashboard statistics",
      "Authentication",
      "Role-based access",
    ],
    purpose:
      "Built collaboratively as a college project to practice full-stack Laravel development and real-world inventory management workflows.",
    links: {
      github: "https://github.com/Foolmannn/mis-inventory-management-system",
      liveDemo: "https://mis-inventory-management-system.onrender.com/",
    },
    contributors: [
      {
        name: "Shishir Adhikari",
        role: "Backend",
        github: "https://github.com/ShishirAdhikari12",
      },
      {
        name: "Suman Pun Magar",
        role: "Frontend",
        github: "https://github.com/Foolmannn",
      },
      {
        name: "Suman Giri",
        role: "Testing and Documentation",
        github: "https://github.com/Sumangiri1312",
      },
    ],
  },
];