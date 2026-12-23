'use client'

import Image from "next/image";
import Logo from "@/public/Logo.png"
import { useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";

export default function Home() {
  const [isClick, setIsClick] = useState(false)
  const toggle = () => {
      setIsClick(prev => !prev)
  }
  return (
    <div className="max-w-[1140px] mx-auto px-4 flex items-center min-h-20 border-b border-black/10">
        <div className=" flex justify-between items-center relative w-full">

      {/* logo */}
      <div className="flex items-center justify-between  w-full">

      <div className=" h-fit w-28">
        <Image src = {Logo} className="h-" alt="" width={150} height={150}/>
      </div>

      {/* Links  */}
        <ul className=" md:items-center gap-3 hidden md:flex">
       
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
        <div className="flex items-center md:hidden">

         {!isClick ? <button className=" absolute right-0" onClick={toggle}> <RxHamburgerMenu size={26}/> </button>
        : 
        <button className=" absolute right-0" onClick={toggle}> <IoMdClose size={26}/> </button>
      }  

      {/* Mobile Popup  */}
     
        <ul className={`fixed top-20 z-50 h-[calc(100vh-5rem)] md:hidden right-0 w-full overflow-y-auto py-20 rounded-xl bg-white border border-white/20 flex flex-col items-center gap-8 text-xl transition-transform duration-700 ease-in-out ${isClick ? "translate-x-0" : "translate-x-full"}`}>
      <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
      
      </div>
      </div>
        </div>
    </div>
  );
}