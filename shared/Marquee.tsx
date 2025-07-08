import React from "react";

// marquee data
import { marqueeData } from "@/utils/data";
import Image from "next/image";
import { Title24 } from "@/components/common/Title";

const Marquee = () => {
  const doubledComponents = marqueeData ? [...marqueeData, ...marqueeData] : [];

  return (
    <div className=" flex flex-col gap-10  section-padding-x section-padding-y">
      <p className=" text-[48px] font-semibold text-[#1F1F1F] w-full text-center">
      What   <span className="text-[#D25448]">Our Customers</span> Are Saying
      </p>

      <div className="flex gap-10 ">
        <div className="slider-container h-80 w-full relative overflow-hidden [mask-image:_linear-gradient(to_bottom,transparent_0,_black_60px,_black_calc(100%-60px),transparent_100%)]">
          <div className="marqueeSliderUp flex flex-col items-center gap-5">
            {doubledComponents.map((item, index) => (
              <div
                style={{
                  boxShadow: "0px 4px 43.6px 9px rgba(0, 0, 0, 0.05)",
                }}
                className=" p-6 bg-[#FEFEFE] rounded-[16px] flex flex-col gap-4"
                key={index}
              >
                <div className=" flex items-center gap-2">
                  <div className=" w-[72px] h-[72px] rounded-full aspect-square">
                    <Image
                      src={item?.image}
                      alt={item?.name}
                      className=" w-full h-full object-cover rounded-full aspect-square"
                    />
                  </div>
                  <div className=" flex flex-col gap-1">
                    <Title24 className=" text-[#151C24]  font-normal">
                      {item?.name}
                    </Title24>

                    <p className=" text-[#93979A] font-normal text-base">
                      {item?.dept}
                    </p>
                  </div>
                </div>
                <p className=" text-[#696969] text-base leading-[32px] font-normal">
                  {item?.review}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="slider-container h-80 w-full relative overflow-hidden [mask-image:_linear-gradient(to_bottom,transparent_0,_black_60px,_black_calc(100%-60px),transparent_100%)]">
          <div className="marqueeSliderDown flex flex-col items-center gap-5">
            {doubledComponents.map((item, index) => (
              <div
                style={{
                  boxShadow: "0px 4px 43.6px 9px rgba(0, 0, 0, 0.05)",
                }}
                className=" p-6 bg-[#FEFEFE] rounded-[16px] flex flex-col gap-4"
                key={index}
              >
                <div className=" flex items-center gap-2">
                  <div className=" w-[72px] h-[72px] rounded-full aspect-square">
                    <Image
                      src={item?.image}
                      alt={item?.name}
                      className=" w-full h-full object-cover rounded-full aspect-square"
                    />
                  </div>
                  <div className=" flex flex-col gap-1">
                    <Title24 className=" text-[#151C24]  font-normal">
                      {item?.name}
                    </Title24>

                    <p className=" text-[#93979A] font-normal text-base">
                      {item?.dept}
                    </p>
                  </div>
                </div>
                <p className=" text-[#696969] text-base leading-[32px] font-normal">
                  {item?.review}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="slider-container h-80 w-full relative overflow-hidden [mask-image:_linear-gradient(to_bottom,transparent_0,_black_60px,_black_calc(100%-60px),transparent_100%)]">
          <div className="marqueeSliderUp flex flex-col items-center gap-5">
            {doubledComponents.map((item, index) => (
              <div
                style={{
                  boxShadow: "0px 4px 43.6px 9px rgba(0, 0, 0, 0.05)",
                }}
                className=" p-6 bg-[#FEFEFE] rounded-[16px] flex flex-col gap-4"
                key={index}
              >
                <div className=" flex items-center gap-2">
                  <div className=" w-[72px] h-[72px] rounded-full aspect-square">
                    <Image
                      src={item?.image}
                      alt={item?.name}
                      className=" w-full h-full object-cover rounded-full aspect-square"
                    />
                  </div>
                  <div className=" flex flex-col gap-1">
                    <Title24 className=" text-[#151C24]  font-normal">
                      {item?.name}
                    </Title24>

                    <p className=" text-[#93979A] font-normal text-base">
                      {item?.dept}
                    </p>
                  </div>
                </div>
                <p className=" text-[#696969] text-base leading-[32px] font-normal">
                  {item?.review}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marquee;
