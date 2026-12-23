"use client"

import { BsShieldCheck } from "react-icons/bs";
import { CiCircleCheck } from "react-icons/ci";
import { IoSettingsOutline } from "react-icons/io5";
import { SiDevelopmentcontainers } from "react-icons/si";
import { TbPencilFilled } from "react-icons/tb";

export default function Services () {
    const skills = [
  { name: "JavaScript", level: 85 },
  { name: "React JS", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "MERN Stack", level: 90 },
  { name: "HTML & CSS", level: 89 },
];
 return (
    <div className="mt-16 bg-[#F9F9F9] px-4 minh-screen">

        <div className="mx-auto py-25 max-w-[1140px] flex gap-15">
        {/* Left One */}
        <div className=" w-[50%] clear-start flex flex-col gap-5 ">
     <h3 className="text-xs font-semibold tracking-[0.2em] text-[#BD6724] uppercase sm:text-sm" >Services</h3>
     <h1 className="text-4xl font-bold">I offer a Full-cycle of Web <br/> Development Services</h1>
     <p className="text-[#837A88] text-base leading-relaxed">For more than 5 years our experts have been accomplishing enough with modern Web Development, new generation programming language, and Full Stack developers to deliver cost-effective solutions.
        <br/> <br/>
        And also, I can provide you experts if you need for any technology.
     </p>

     {/* Stack Div  */}
    <div className="flex w-full flex-col gap-6 mt-7">
      {skills.map(({ name, level }) => (
        <div key={name} className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold tracking-wider uppercase sm:text-sm">
            <span className="text-neutral-900">{name}</span>
            <span className="font-normal text-[#837A88]">{level}%</span>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full rounded-full bg-[#BD6724]"
              style={{ width: `${level}%` }}
            />
          </div>
        </div>
      ))}
    </div>
        </div>


        {/* Right One  */}
        <div className="w-[50%] flex gap-8">
            {/* First Column  */}
        <div className="flex flex-col w-[50%] gap-6">
       {/* Containers  */}
       <div className="rounded-2xl shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] min-w-[45%] min-h-[230px] flex justify-center items-center">
         <div className="flex flex-col gap-3 font-semibold">
            <span className="text-orange-500 self-center"> <CiCircleCheck size={35} /> </span>
            <p className="text-lg">R & D</p>
         </div>
       </div>

       {/* 2 */}
       <div className="rounded-2xl shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] min-w-[45%] min-h-[230px] flex justify-center items-center">
         <div className="flex flex-col gap-3 font-semibold">
            <span className="text-orange-500 self-center"> <BsShieldCheck size={35} /> </span>
            <p className="text-lg">Quality</p>
         </div>
       </div>

       {/* 3  */}
       <div className="rounded-2xl shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] min-w-[45%] min-h-[230px] flex justify-center items-center">
         <div className="flex flex-col gap-3 font-semibold">
            <span className="text-orange-500 self-center"> <IoSettingsOutline size={35} /> </span>
            <p className="text-lg">Maintain</p>
         </div>
       </div>
        </div>



        {/* Second Column  */}
        <div className="flex flex-col w-[50%] ">
      <div className="flex flex-col gap-6">
       {/* Containers  */}
       <div className="rounded-2xl shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] min-w-[45%] min-h-[230px] flex justify-center items-center">
         <div className="flex flex-col gap-3">
            <span className="text-orange-500 self-center"> <TbPencilFilled size={35} /> </span>
            <p className="text-lg">R & D</p>
         </div>
       </div>

       {/* 2 */}
       <div className="rounded-2xl shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] min-w-[45%] min-h-[230px] flex justify-center items-center">
         <div className="flex flex-col gap-3 font-semibold">
            <span className="text-orange-500 self-center"> <SiDevelopmentcontainers  size={35} /> </span>
            <p className="text-lg">Quality</p>
         </div>
       </div>

        </div>
        </div>
        </div>
        </div>
    </div>
 )
}