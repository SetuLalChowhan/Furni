import React from "react";
import ProductFilters from "./ProductFilters";
import { featureProducts } from "@/utils/data";
import ProductCard from "../common/ProductCard";
import CommonBtn from "../common/CommonBtn";

const ProductCollections = () => {
  return <div className=" flex flex-col gap-6 section-padding-x section-padding-y">
     <p className="text-[48px] font-semibold text-[#1F1F1F] w-full text-center">
        Product <span className="text-[#D25448]">Collections</span> 
      </p>
      <ProductFilters/>

      <div className=" grid grid-cols-4 gap-4 mt-4">
        {featureProducts?.map((item, index) => (
          <ProductCard key={index} item={item}/>
        ))}
      </div>

      <div  className=" flex w-full justify-center items-center">
        <CommonBtn path="#" className=" text-white bg-[#D25448]">
          See More products
        </CommonBtn>
      </div>

  </div>;
};

export default ProductCollections;
