import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/components/CategoryPage";

export const Route = createFileRoute("/men")({
  head: () => ({
    meta: [
      { title: "Men — Elegant" },
      { name: "description", content: "Premium menswear: panjabi, shirts, polo, and accessories tailored for the modern man." },
      { property: "og:title", content: "Men — Elegant" },
      { property: "og:description", content: "Premium menswear by Elegant." },
    ],
  }),
  component: () => <CategoryPage eyebrow="Menswear" title="Men" description="Tailored silhouettes and hand-finished embroidery for the modern man." />,
});
