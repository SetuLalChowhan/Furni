import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Title24 } from './Title'
import RatingStars from './RatingStars'
import { LuShoppingCart } from 'react-icons/lu'

interface ProductCardProps {
  item:any
}

const ProductCard = ({item}:ProductCardProps) => {
  return (
    <Link href={`#`}  className=" flex flex-col gap-3">
            <Image
              priority
              src={item.image}
              className=" w-full h-full object-cover block"
              alt={item.title}
            />
            <div className=" w-full flex items-center gap-2 justify-between">
              <Title24>{item.title}</Title24>

              <span className=" p-3 bg-white group duration-200 hover:bg-black border-[1px] border-gray-500 rounded-full aspect-square flex justify-center items-center shadow-2xl"><LuShoppingCart size={20}  className=" group-hover:text-white  text-black"/></span>
            </div>

            <div className=" flex items-center gap-1">
              <p className=" text-lg text-[#696969] font-medium">{item?.category}</p>
              <span className=" flex items-center gap-1"><RatingStars rating={item?.rating} size={20} />({item?.total_rating}) </span>

            </div>

            <p className="text-[#D25448] text-2xl font-semibold ">৳{item?.price}</p>
          </Link>
  )
}

export default ProductCard