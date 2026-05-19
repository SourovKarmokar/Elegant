import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/components/CategoryPage";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "Eid ul Adha 2026 Collection — Elegant" },
      { name: "description", content: "Festive heirloom pieces hand-crafted for Eid ul Adha 2026." },
      { property: "og:title", content: "Eid ul Adha 2026 Collection — Elegant" },
      { property: "og:description", content: "The festive edit by Elegant." },
    ],
  }),
  component: () => <CategoryPage eyebrow="Eid ul Adha 2026" title="The Festive Edit" description="Heirloom-quality embroidery for the season's most special moments." />,
});
