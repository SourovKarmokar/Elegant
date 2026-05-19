import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/components/CategoryPage";

export const Route = createFileRoute("/women")({
  head: () => ({
    meta: [
      { title: "Women — Elegant" },
      { name: "description", content: "Luxury womenswear: salwar kameez, saree, kurti, and contemporary silhouettes." },
      { property: "og:title", content: "Women — Elegant" },
      { property: "og:description", content: "Luxury womenswear by Elegant." },
    ],
  }),
  component: () => <CategoryPage eyebrow="Womenswear" title="Women" description="Hand-finished embroidery and signature silhouettes for every occasion." />,
});
