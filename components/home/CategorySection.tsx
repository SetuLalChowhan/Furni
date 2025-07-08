"use client";

import React from "react";
import Image from "next/image";
import { Title24 } from "../common/Title";
import C1 from "@/assets/images/c1.png";
import C2 from "@/assets/images/c2.png";
import C3 from "@/assets/images/c3.png";
import C4 from "@/assets/images/c4.png";
import C5 from "@/assets/images/c5.png";
import C6 from "@/assets/images/c6.png";
import Link from "next/link";

type CategoryItem = {
  id: number;
  title: string;
  products: number;
  image: any; // or use StaticImageData if all images are imported statically
};

type CategoryBlock =
  | {
      type: "column";
      items: CategoryItem[];
    }
  | {
      type: "single";
      item: CategoryItem;
    };

const categoryData: CategoryBlock[] = [
  {
    type: "column",
    items: [
      { id: 1, title: "Dining Table", products: 250, image: C1 },
      { id: 2, title: "Arm Chair", products: 250, image: C2 },
    ],
  },
  {
    type: "single",
    item: { id: 3, title: "Dining Table", products: 250, image: C3 },
  },
  {
    type: "column",
    items: [
      { id: 4, title: "Lounge", products: 250, image: C4 },
      { id: 5, title: "Sofa", products: 250, image: C5 },
    ],
  },
  {
    type: "single",
    item: { id: 6, title: "Cabinet", products: 250, image: C6 },
  },
];

const CategorySection: React.FC = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 section-padding-y section-padding-x">
      {categoryData.map((block, index) => {
        if (block.type === "column") {
          return (
            <div key={index} className="flex flex-col gap-4 h-full">
              {block.items.map((item) => (
                <Link
                href={`#`}
                  key={item.id}
                  className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden"
                >
                  <Image
                    priority
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="relative z-10 p-4 text-white h-full flex flex-col justify-end">
                    <Title24>{item.title}</Title24>
                    <p className="underline text-[#696969] text-sm">
                      {item.products} Products
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          );
        } else if (block.type === "single") {
          const item = block.item;
          return (
            <Link
            href={`#`}
              key={item.id}
              className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden"
            >
              <Image
                priority
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-0 right-0 z-10 p-6 text-white backdrop-blur-sm">
                <Title24>{item.title}</Title24>
                <p className="underline text-[#696969] text-sm">
                  {item.products} Products
                </p>
              </div>
            </Link>
          );
        } else {
          return null;
        }
      })}
    </div>
  );
};

export default CategorySection;
