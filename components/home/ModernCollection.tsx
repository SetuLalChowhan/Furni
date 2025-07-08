import Image from 'next/image'
import React from 'react'
import ModernBanner from "@/assets/images/Add.png"
import CommonBtn from '../common/CommonBtn'

const ModernCollection = () => {
  return (
    <div className=' w-full min-h-[700px] my-20 p-[140px]  relative'>
        <Image src={ModernBanner} alt='Modern Collections' className=' w-full h-full object-cover absolute inset-0' />
        <div className='  max-w-[664px]  items-start relative flex flex-col gap-5'>
            <h2 className=' text-[96px] leading-[115px]  font-bold text-[#FEFEFE]'>
            Modern Home Collections
            </h2>
            <CommonBtn path='#' className=' bg-[#D25448] text-white hover:opacity-85 duration-200'>
            See All Collections
            </CommonBtn>

        </div>

    </div>
  )
}

export default ModernCollection