import Link from "next/link";
import React from "react";

interface CommonBtnProps {
  children: React.ReactNode;
  className?: string;
  path: string;
}

const CommonBtn = ({ children, path, className = "" }: CommonBtnProps) => {
  return (
    <Link
      href={path}
      className={`
        ${className}
        min-w-[230px] h-[60px]
        px-8 py-[14px] 
        text-lg font-medium text-center
        rounded-full flex justify-center items-center
        transition-all duration-300 ease-in-out
        
      `}
    >
      {children}
    </Link>
  );
};

export default CommonBtn;
