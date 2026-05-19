import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/components/CategoryPage";

export const Route = createFileRoute("/sale")({
  head: () => ({
    meta: [
      { title: "Sale — Elegant" },
      { name: "description", content: "Limited-time markdowns on selected Elegant pieces. Up to 40% off." },
      { property: "og:title", content: "Sale — Elegant" },
      { property: "og:description", content: "Limited-time sale from Elegant." },
    ],
  }),
  component: () => <CategoryPage eyebrow="Limited Time" title="Sale" description="Selected pieces marked down — while sizes last." />,
});
