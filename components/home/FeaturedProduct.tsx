import { featureProducts } from "@/utils/data";
import Image from "next/image";
import React from "react";
import { Title24 } from "../common/Title";
import { CartIcons } from "../iocns/CustomIcons";
import RatingStars from "../common/RatingStars";
import Link from "next/link";
import { LuShoppingCart } from "react-icons/lu";
import ProductCard from "../common/ProductCard";
const FeaturedProduct = () => {
  return (
    <div className=" flex relative flex-col gap-8 section-padding-x ">
      <p className=" text-[48px] font-semibold text-[#1F1F1F] w-full text-center">
        Our <span className="text-[#D25448]">Featured</span> Products
      </p>
      <div className=" grid grid-cols-4 gap-4">
        {featureProducts?.slice(0,4)?.map((item, index) => (
          <ProductCard key={index} item={item}/>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProduct;
