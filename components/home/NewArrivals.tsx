import { newArrival } from "@/utils/data";
import React from "react";
import ProductCard from "../common/ProductCard";

const NewArrivals = () => {
  return (
    <div className="flex flex-col gap-10 section-padding-x bg-[#FBEEED] py-14">
      <p className="text-[48px] font-semibold text-[#1F1F1F] w-full text-center">
        Our <span className="text-[#D25448]">New</span> Arrivals
      </p>

      {/* First 2 items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {newArrival.slice(0, 2).map((item, index) => (
          <ProductCard item={item} key={index} />
        ))}
      </div>

      {/* Next 3 items with middle item (index 1) taking more space */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {newArrival.slice(2, 5).map((item, index) => (
          <ProductCard item={item} key={index} />
        ))}
      </div>
    </div>
  );
};

export default NewArrivals;
