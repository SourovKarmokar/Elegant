import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/components/CategoryPage";

export const Route = createFileRoute("/accessories")({
  head: () => ({
    meta: [
      { title: "Accessories — Elegant" },
      { name: "description", content: "Curated leather goods, jewelry, eyewear, and footwear to complete the look." },
      { property: "og:title", content: "Accessories — Elegant" },
      { property: "og:description", content: "Premium accessories by Elegant." },
    ],
  }),
  component: () => <CategoryPage eyebrow="The Finishing Touch" title="Accessories" description="Curated leather, jewelry, and footwear to complete every look." />,
});
