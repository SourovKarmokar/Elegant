import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/components/CategoryPage";

export const Route = createFileRoute("/new-arrival")({
  head: () => ({
    meta: [
      { title: "New Arrivals — Elegant" },
      { name: "description", content: "Just-dropped pieces from the Elegant studio. Be first to wear the new season." },
      { property: "og:title", content: "New Arrivals — Elegant" },
      { property: "og:description", content: "Latest drops from Elegant." },
    ],
  }),
  component: () => <CategoryPage eyebrow="Just Dropped" title="New Arrivals" description="Be the first to wear our newest pieces from the studio." />,
});
