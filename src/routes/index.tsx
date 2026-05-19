import { createFileRoute } from "@tanstack/react-router";
import HeroSlider from "@/components/home/HeroSlider";
import VideoSection from "@/components/home/VideoSection";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import NewArrivals from "@/components/home/NewArrivals";
import CustomerDiaries from "@/components/home/CustomerDiaries";
import StyledByYou from "@/components/home/StyledByYou";
import PromoBanners from "@/components/home/PromoBanners";
import Newsletter from "@/components/home/Newsletter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elegant — Luxury Fashion Bangladesh | Eid ul Adha 2026" },
      {
        name: "description",
        content:
          "Discover Elegant's premium fashion collection — hand-finished panjabi, saree, salwar kameez, and accessories for men, women, and kids.",
      },
      { property: "og:title", content: "Elegant — Luxury Fashion Bangladesh" },
      {
        property: "og:description",
        content: "Premium Eid ul Adha 2026 collection. Festive glamour, hand-finished in Dhaka.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <HeroSlider />
      <VideoSection />
      <CategoryGrid />
      <FeaturedProducts />
      <NewArrivals />
      <CustomerDiaries />
      <StyledByYou />
      <PromoBanners />
      <Newsletter />
    </>
  );
}
