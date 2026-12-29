
"use client";

import type { ReactNode } from "react";
import { BsShieldCheck } from "react-icons/bs";
import { CiCircleCheck } from "react-icons/ci";
import { IoSettingsOutline } from "react-icons/io5";
import { SiDevelopmentcontainers } from "react-icons/si";
import { TbPencilFilled } from "react-icons/tb";

const skills = [
  { name: "JavaScript", level: 85 },
  { name: "React JS", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "MERN Stack", level: 90 },
  { name: "HTML & CSS", level: 89 },
];

const pillars: {
  title: string;
  icon: ReactNode;
  offsetOnDesktop?: boolean;
}[] = [
  { title: "R & D", icon: <CiCircleCheck size={36} /> },
  { title: "Design", icon: <TbPencilFilled size={32} />, offsetOnDesktop: true },
  { title: "Quality", icon: <BsShieldCheck size={32} /> },
  {
    title: "Deployment",
    icon: <SiDevelopmentcontainers size={32} />,
    offsetOnDesktop: true,
  },
  { title: "Maintain", icon: <IoSettingsOutline size={34} /> },
];

export default function Services() {
  return (
    <section
      id="services"
      className="mt-20 scroll-mt-20 bg-[#F9F9F9] py-16 sm:py-20 lg:mt-24 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1140px] flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-14">
        {/* Left Column */}
        <div className="flex w-full flex-col gap-5 lg:w-1/2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BD6724] sm:text-sm">
            Services
          </span>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            I offer a Full-cycle of Web{" "}
            Development  Services
          </h2>

          <p className="max-w-xl text-sm leading-7 text-[#837A88] sm:text-base sm:leading-8 lg:text-[17px]">
            I focus on delivering modern web development solutions using
            current technologies and efficient development practices to build
            responsive, reliable, and user-friendly applications.
          </p>

          <p className="max-w-xl text-sm leading-7 text-[#837A88] sm:text-base sm:leading-8 lg:text-[17px]">
            From frontend development to deployment and maintenance, I aim to
            create solutions that meet project requirements and provide a
            smooth user experience.
          </p>

          {/* Skill Bars */}
          <div className="mt-4 flex w-full flex-col gap-6">
            {skills.map(({ name, level }) => (
              <div key={name} className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider sm:text-sm">
                  <span className="text-neutral-900">{name}</span>
                  <span className="font-normal tabular-nums text-[#837A88]">
                    {level}%
                  </span>
                </div>

                <div
                  className="h-1 w-full overflow-hidden rounded-full bg-black/10"
                  role="progressbar"
                  aria-label={`${name} skill level`}
                  aria-valuenow={level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-[#BD6724]"
                    style={{ width: `${level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Responsive Card Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:w-1/2 lg:items-start">
          {pillars.map(({ title, icon, offsetOnDesktop }) => (
            <div
              key={title}
              className={`flex min-h-[160px] items-center justify-center rounded-2xl bg-white p-5 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] sm:min-h-[190px] sm:p-6 lg:min-h-[220px] ${
                offsetOnDesktop ? "sm:translate-y-8" : ""
              }`}
            >
              <div className="flex flex-col items-center gap-3 font-semibold">
                <span className="text-[#BD6724]">{icon}</span>
                <p className="text-base text-neutral-950 sm:text-lg lg:text-xl">
                  {title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
