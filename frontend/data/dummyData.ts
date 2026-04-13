import { Board } from "../types";

export const dummyData: Board = {
  columns: [
    {
      id: "col-1",
      title: "Backlog",
      cards: [
        { id: "card-1", title: "Research competitors", details: "Analyze top 5 competitors and document findings" },
        { id: "card-2", title: "Setup analytics", details: "Integrate Google Analytics tracking" },
      ],
    },
    {
      id: "col-2",
      title: "To Do",
      cards: [
        { id: "card-3", title: "Design system", details: "Create color palette and typography guide" },
      ],
    },
    {
      id: "col-3",
      title: "In Progress",
      cards: [
        { id: "card-4", title: "Build auth flow", details: "Implement login and registration screens" },
        { id: "card-5", title: "API integration", details: "Connect frontend to REST API endpoints" },
      ],
    },
    {
      id: "col-4",
      title: "Review",
      cards: [
        { id: "card-6", title: "Homepage redesign", details: "Update hero section and improve CTAs" },
      ],
    },
    {
      id: "col-5",
      title: "Done",
      cards: [
        { id: "card-7", title: "Project setup", details: "Initialize NextJS with TypeScript" },
        { id: "card-8", title: "Wireframes", details: "Complete wireframes for all screens" },
      ],
    },
  ],
};
