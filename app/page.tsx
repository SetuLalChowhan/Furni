import Banner from "@/components/home/Banner";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProduct from "@/components/home/FeaturedProduct";
import FeaturesSection from "@/components/home/FeaturesSection";
import ModernCollection from "@/components/home/ModernCollection";
import NewArrivals from "@/components/home/NewArrivals";
import ProductCollections from "@/components/home/ProductCollections";
import Marquee from "@/shared/Marquee";
import DemoImage from "@/assets/images/demo.png"

import Image from "next/image";

export default function Home() {
  return (
    <div className=" flex flex-col">
      <Banner />
      <CategorySection />
      <FeaturedProduct />
      <ModernCollection />
      <NewArrivals />
      <ProductCollections/>
      <FeaturesSection/>
      <div  className=" w-full h-full">
        <Image
          src={DemoImage}
          alt="demo"
          className=" w-full h-full object-cover"
          />

      </div>
      <Marquee/>
    </div>
  );
}
