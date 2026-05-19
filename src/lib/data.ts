import hero1 from "@/assets/hero-sabila.jpg";
import hero2 from "@/assets/hero-family.jpg";
import hero3 from "@/assets/hero-saree.jpg";
import hero4 from "@/assets/hero-salwar.jpg";
import hero5 from "@/assets/hero-panjabi.jpg";
import hero6 from "@/assets/hero-kids.jpg";
import catMen from "@/assets/cat-men.jpg";
import catWomen from "@/assets/cat-women.jpg";
import catKids from "@/assets/cat-kids.jpg";
import catPanjabi from "@/assets/cat-panjabi.jpg";
import catPolo from "@/assets/cat-polo.jpg";
import catSaree from "@/assets/cat-saree.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";
import catFootwear from "@/assets/cat-footwear.jpg";
import prod1 from "@/assets/prod-1.jpg";
import prod2 from "@/assets/prod-2.jpg";
import prod3 from "@/assets/prod-3.jpg";
import prod4 from "@/assets/prod-4.jpg";
import prod5 from "@/assets/prod-5.jpg";
import prod6 from "@/assets/prod-6.jpg";
import prod7 from "@/assets/prod-7.jpg";
import prod8 from "@/assets/prod-8.jpg";
import diary1 from "@/assets/diary-1.jpg";
import diary2 from "@/assets/diary-2.jpg";
import diary3 from "@/assets/diary-3.jpg";
import diary4 from "@/assets/diary-4.jpg";
import diary5 from "@/assets/diary-5.jpg";
import diary6 from "@/assets/diary-6.jpg";
import promoEid from "@/assets/promo-eid.jpg";
import promoCouple from "@/assets/promo-couple.jpg";
import videoPoster from "@/assets/video-poster.jpg";

export const heroSlides = [
  { image: hero1, eyebrow: "", title: "Festive Glamour", subtitle: "", cta: "Shop Women", href: "/women" },
  { image: hero2, eyebrow: "", title: "Eid-ul-Adha Collection", subtitle: "", cta: "Shop Collection", href: "/collection" },
  { image: hero3, eyebrow: "", title: "Heritage Eid Saree", subtitle: "", cta: "Shop Saree", href: "/women" },
  { image: hero4, eyebrow: "", title: "Elegant Salwar Kameez", subtitle: "", cta: "Shop Women", href: "/women" },
  { image: hero5, eyebrow: "", title: "Regal Panjabi", subtitle: "", cta: "Shop Men", href: "/men" },
  { image: hero6, eyebrow: "", title: "Little Eid Wonders", subtitle: "", cta: "Shop Kids", href: "/kids" },
];

export const categories = [
  { name: "Men", image: catMen, href: "/men" },
  { name: "Women", image: catWomen, href: "/women" },
  { name: "Kids", image: catKids, href: "/kids" },
  { name: "Panjabi", image: catPanjabi, href: "/men" },
  { name: "Polo", image: catPolo, href: "/men" },
  { name: "Saree", image: catSaree, href: "/women" },
  { name: "Accessories", image: catAccessories, href: "/accessories" },
  { name: "Footwear", image: catFootwear, href: "/accessories" },
];

export type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  hoverImage: string;
  badge?: "NEW" | "SALE" | "TRENDING" | "BESTSELLER";
};

export const featuredProducts: Product[] = [
  { id: "p1", title: "Cream Embroidered Panjabi", category: "Men", price: 4990, oldPrice: 6500, image: prod1, hoverImage: catPanjabi, badge: "BESTSELLER" },
  { id: "p2", title: "Pink Salwar Kameez Set", category: "Women", price: 5890, oldPrice: 7900, image: prod2, hoverImage: catWomen, badge: "SALE" },
  { id: "p3", title: "Navy Premium Polo", category: "Men", price: 1890, image: prod3, hoverImage: catPolo, badge: "NEW" },
  { id: "p4", title: "Red Silk Banarasi Saree", category: "Women", price: 12500, oldPrice: 15000, image: prod4, hoverImage: catSaree, badge: "TRENDING" },
];

export const newArrivals: Product[] = [
  { id: "n1", title: "Ivory Tunic Blouse", category: "Women", price: 2490, image: prod5, hoverImage: catWomen, badge: "NEW" },
  { id: "n2", title: "Indigo Slim Denim", category: "Men", price: 3290, image: prod6, hoverImage: catMen, badge: "NEW" },
  { id: "n3", title: "Onyx Resort Shirt", category: "Men", price: 2890, image: prod7, hoverImage: catMen, badge: "TRENDING" },
  { id: "n4", title: "Festive Kids Set", category: "Kids", price: 3490, image: prod8, hoverImage: catKids, badge: "NEW" },
  { id: "n5", title: "Cream Embroidered Panjabi", category: "Men", price: 4990, image: prod1, hoverImage: catPanjabi, badge: "SALE" },
  { id: "n6", title: "Red Silk Saree", category: "Women", price: 12500, image: prod4, hoverImage: catSaree, badge: "BESTSELLER" },
];

export const customerDiaries = [
  { image: diary1, name: "Shumu Maruf", product: "Nazia 2PC", height: "tall" },
  { image: diary2, name: "Fahrin Faiza", product: "Nuray 2PC", height: "short" },
  { image: diary3, name: "Maymuna Hossain", product: "Apsara", height: "tall" },
  { image: diary4, name: "Maisha Mahjabeen", product: "Jhanvi 3PC", height: "medium" },
  { image: diary5, name: "The Rahman Family", product: "Eid Collection", height: "short" },
  { image: diary6, name: "Tasnia Karim", product: "Garden Maxi", height: "tall" },
];

export const promoBanners = [
  {
    image: promoEid,
    eyebrow: "EID UL ADHA",
    title: "The Festive Edit",
    subtitle: "Hand-embroidered heirlooms for the season.",
    cta: "Shop Eid Collection",
    href: "/collection",
  },
  {
    image: promoCouple,
    eyebrow: "COUPLE COLLECTION",
    title: "Together in Style",
    subtitle: "Coordinated luxury for two.",
    cta: "Discover Pairs",
    href: "/new-arrival",
  },
];

export { videoPoster };

export const allProducts: Product[] = [...featuredProducts, ...newArrivals];

export function getProductById(id: string): Product | undefined {
  return allProducts.find((p) => p.id === id);
}

export const navLinks = [
  { name: "Men", href: "/men" },
  { name: "Women", href: "/women" },
  { name: "Kids", href: "/kids" },
  { name: "Accessories", href: "/accessories" },
  { name: "New Arrival", href: "/new-arrival" },
  { name: "Collection", href: "/collection" },
  { name: "Sale", href: "/sale" },
] as const;

export const megaMenus: Record<string, { image: string; groups: { title: string; items: string[] }[] }> = {
  Women: {
    image: catWomen,
    groups: [
      { title: "Ethnic", items: ["Salwar Kameez", "Kameez", "Saree", "Gown", "Maxi"] },
      { title: "Western", items: ["Tops & Tees", "Tunics", "Bottoms", "Abaya"] },
      { title: "Accessories", items: ["Jewelry", "Bags", "Shoes"] },
    ],
  },
  Men: {
    image: catMen,
    groups: [
      { title: "Ethnic", items: ["Panjabi", "Sherwani", "Kurta Sets"] },
      { title: "Western", items: ["Shirts", "Polo", "T-Shirt", "Pajama", "Bottoms"] },
      { title: "Essentials", items: ["Accessories", "Shoes"] },
    ],
  },
  Kids: {
    image: catKids,
    groups: [
      { title: "Kid Girl", items: ["Frocks", "Tunics", "Salwar Kameez", "Ghagra Choli"] },
      { title: "Kid Boy", items: ["Panjabi", "Shirts", "Polo", "T-Shirt", "Pajama"] },
      { title: "New Born", items: ["Boy", "Girl", "Mini Me"] },
    ],
  },
};
