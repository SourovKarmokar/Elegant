import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/components/CategoryPage";

export const Route = createFileRoute("/kids")({
  head: () => ({
    meta: [
      { title: "Kids — Elegant" },
      { name: "description", content: "Festive and everyday kidswear, mini-me sets, and ethnic outfits." },
      { property: "og:title", content: "Kids — Elegant" },
      { property: "og:description", content: "Premium kidswear by Elegant." },
    ],
  }),
  component: () => <CategoryPage eyebrow="Kidswear" title="Kids" description="Joyful, beautifully made pieces for the next generation." />,
});
