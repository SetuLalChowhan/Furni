import { StaticImageData } from "next/image";
import F1 from "@/assets/images/f1.png";
import F2 from "@/assets/images/f2.png";
import F3 from "@/assets/images/f3.png";
import F4 from "@/assets/images/f4.png";
import N1 from "@/assets/images/n1.png";
import N2 from "@/assets/images/n2.png";
import N3 from "@/assets/images/n3.png";
import N4 from "@/assets/images/n4.png";
import N5 from "@/assets/images/n5.png";
type NavIcons = {
  readonly id: number;
  name: string;
  path: string;
};

export const navlinks: NavIcons[] = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "Shop Now",
    path: "/shop",
  },
  {
    id: 3,
    name: "About us",
    path: "/about",
  },
  {
    id: 4,
    name: "Category",
    path: "/category",
  },
  {
    id: 5,
    name: "Contact us",
    path: "/contact",
  },
];

type FeatureProducts = {
  readonly id: number;
  title: string;
  smallTitle: string;
  image: string | StaticImageData;
  rating: number;
  price: number;
  total_rating: number;
  category: string;
};

export const featureProducts: FeatureProducts[] = [
  {
    id: 1,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F1,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 2,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F2,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 3,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F3,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 4,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F4,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 1,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F1,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 2,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F2,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 3,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F3,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 4,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F4,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 1,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F1,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 2,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F2,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 3,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F3,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 4,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: F4,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
];

export const newArrival: FeatureProducts[] = [
  {
    id: 1,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: N1,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 2,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: N2,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 3,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: N3,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 4,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: N4,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
  {
    id: 5,
    title: "Comfortable Sofa",
    smallTitle: "Century Bed",
    image: N4,
    rating: 5,
    price: 5000,
    total_rating: 12,
    category: "Lounge",
  },
];

type FilterProps = {
  readonly id: number;
  label: string;
  value: string;
};

export const productFilters: FilterProps[] = [
  {
    id: 1,
    label: "All Products",
    value: "all_products",
  },
  {
    id: 2,
    label: "Sofa",
    value: "sofa",
  },
  {
    id: 3,
    label: "Cabinet",
    value: "cabinet",
  },
  {
    id: 4,
    label: "Arm Chair",
    value: "arm_chair",
  },
  {
    id: 5,
    label: "Mirror",
    value: "mirror",
  },
  {
    id: 6,
    label: "Bed",
    value: "bed",
  },
  {
    id: 7,
    label: "Lounge",
    value: "lounge",
  },
  {
    id: 8,
    label: "Dining Table",
    value: "dining_table",
  },
  {
    id: 9,
    label: "Daybed",
    value: "daybed",
  },
  {
    id: 1,
    label: "All Products",
    value: "all_products",
  },
  {
    id: 2,
    label: "Sofa",
    value: "sofa",
  },
  {
    id: 3,
    label: "Cabinet",
    value: "cabinet",
  },
  {
    id: 4,
    label: "Arm Chair",
    value: "arm_chair",
  },
  {
    id: 5,
    label: "Mirror",
    value: "mirror",
  },
  {
    id: 6,
    label: "Bed",
    value: "bed",
  },
  {
    id: 7,
    label: "Lounge",
    value: "lounge",
  },
  {
    id: 8,
    label: "Dining Table",
    value: "dining_table",
  },
  {
    id: 9,
    label: "Daybed",
    value: "daybed",
  },
];


type marqueeDataProps = {
  readonly id: number;
  image: string | StaticImageData;
  name: string;
  dept:string;
  review:string
}

import M1 from "@/assets/images/m1.png"

export const marqueeData: marqueeDataProps[] = [
  {
    id: 1,
    name: "Lorri Warf",
    dept: "Auto Works",
    image: M1,
    review:"The Kroma app is beautifully designed, making everyday banking fast and fun!"
  },
  {
    id: 1,
    name: "Lorri Warf",
    dept: "Auto Works",
    image: M1,
    review:"The Kroma app is beautifully designed, making everyday banking fast and fun!"
  },
  {
    id: 1,
    name: "Lorri Warf",
    dept: "Auto Works",
    image: M1,
    review:"The Kroma app is beautifully designed, making everyday banking fast and fun!"
  },
  {
    id: 1,
    name: "Lorri Warf",
    dept: "Auto Works",
    image: M1,
    review:"The Kroma app is beautifully designed, making everyday banking fast and fun!"
  },
  {
    id: 1,
    name: "Lorri Warf",
    dept: "Auto Works",
    image: M1,
    review:"The Kroma app is beautifully designed, making everyday banking fast and fun!"
  },
  {
    id: 1,
    name: "Lorri Warf",
    dept: "Auto Works",
    image: M1,
    review:"The Kroma app is beautifully designed, making everyday banking fast and fun!"
  },
  {
    id: 1,
    name: "Lorri Warf",
    dept: "Auto Works",
    image: M1,
    review:"The Kroma app is beautifully designed, making everyday banking fast and fun!"
  },
  {
    id: 1,
    name: "Lorri Warf",
    dept: "Auto Works",
    image: M1,
    review:"The Kroma app is beautifully designed, making everyday banking fast and fun!"
  },
]