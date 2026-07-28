import { ProjectStatus } from "@prisma/client";

export const defaultProjects = [
  {
    title: "E-Commerce Dashboard",
    description:
      "Manage products, orders, customers, and sales analytics from a modern admin dashboard.",
    status: ProjectStatus.ACTIVE,
    thumbnail: "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
  },
  {
    title: "Task Management App",
    description:
      "Organize tasks, assign team members, and track project progress with Kanban boards.",
    status: ProjectStatus.PENDING,
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    title: "Travel Booking Platform",
    description:
      "Browse destinations, book hotels, and manage travel itineraries in one place.",
    status: ProjectStatus.COMPLETED,
    thumbnail: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    title: "Fitness Tracker",
    description:
      "Track workouts, monitor daily activity, and visualize health statistics over time.",
    status: ProjectStatus.ACTIVE,
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
  },
];