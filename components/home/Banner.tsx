import React from "react";
import BannerImage from "@/assets/images/Banner.png";
import CommonBtn from "../common/CommonBtn";

const Banner = () => {
  return (
    <div
      className="relative h-[725px] ml-4 mr-4 px-[100px]  w-auto rounded-2xl bg-no-repeat bg-center bg-cover"
      style={{ backgroundImage: `url(${BannerImage.src})` }}
    >
      <div className=" absolute inset-0 bg-black/20"></div>
      <div className=" flex flex-col items-start gap-6 max-w-[894px] pt-[174px] relative">
        <h1 className="text-[96px] font-bold text-[#FEFEFE] leading-[115px] traking-[-3.25px]">
          Stylish Cane & Rattan Furniture
        </h1>
        <p className=" text-[24px] font-normal text-white">
          Free Worldwide Shipping & 14‑Day Returns
        </p>
        <div className=" flex items-center gap-[14px]">
          <CommonBtn
            path="/shop"
            className="bg-[#D25448] text-white hover:bg-[#b9443b]"
          >
            Shop Best Sellers
          </CommonBtn>

          <CommonBtn
            path="/collections"
            className="bg-white text-black hover:bg-gray-100 hover:text-[#D25448]"
          >
            Explore Collections
          </CommonBtn>
        </div>
      </div>
    </div>
  );
};

export default Banner;
