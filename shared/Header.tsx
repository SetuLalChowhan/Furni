"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuShoppingCart } from "react-icons/lu";
import Logo from "@/assets/images/Logo.png";
import { AvatarIcon } from "@/components/iocns/CustomIcons";
import { navlinks } from "@/utils/data";

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="w-full shadow-2xl py-3 bg-white section-padding-x flex items-center justify-between sticky top-0 z-50">
      <Link href="/">
        <Image src={Logo} alt="Logo" priority className="w-[120px] h-auto" />
      </Link>

      <nav>
        <ul className="flex items-center gap-8">
          {navlinks.map((item) => (
            <li key={item.id}>
              <Link
                href={item.path}
                className={`text-lg font-normal ${
                  pathname === item.path
                    ? "text-red-500"
                    : "text-custom-primary"
                } hover:text-red-500 transition-colors`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-8">
        {/* Cart */}
        <div className="relative">
          <LuShoppingCart className="text-3xl text-black" />
          <span className="w-4 h-4 absolute -top-1.5 -right-2 flex justify-center items-center rounded-full text-white text-xs bg-red-500">
            4
          </span>
        </div>

        {/* Avatar */}
        <span className=" block -mt-1"><AvatarIcon /></span>
      </div>
    </header>
  );
};

export default Header;
