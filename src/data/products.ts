
import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "01",
    number: "OBJ / 001",
    name: "The Sculpt",
    category: "Sculptural Shoulder Bag",
    description: "An exploration of shape and proportion.",
    color: "#F16A4D",
    background: "#B9A5FF",
    slug: "the-sculpt",
    image: "/images/the-sculpt.webp",
    backImage: "/images/the-sculpt-back.webp",
  },
  {
    id: "02",
    number: "OBJ / 002",
    name: "Soft Geometry",
    category: "Everyday Handbag",
    description: "Softness meets unexpected geometry.",
    color: "#D7FF42",
    background: "#E8E0D3",
    slug: "soft-geometry",
    image: "/images/soft-geometry.webp",
    backImage: "/images/soft-geometry-back.webp",
  },
  {
    id: "03",
    number: "OBJ / 003",
    name: "Odd Theory",
    category: "Statement Handbag",
    description: "Designed to challenge the ordinary.",
    color: "#B9A5FF",
    background: "#F16A4D",
    slug: "odd-theory",
    image: "/images/odd-theory.webp",
    backImage: "/images/odd-theory-back.webp",
  },
];
