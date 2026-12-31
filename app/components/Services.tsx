
"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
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

// Shared entrance animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

// Service cards animation
const cardContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="mt-20">
      <div className="mx-auto flex w-full max-w-[1140px] flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-14">

        {/* Left Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex w-full flex-col gap-5 lg:w-1/2"
        >
          <motion.span
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BD6724] sm:text-sm"
          >
            Services
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl"
          >
            I offer a Full-cycle of Web{" "}
            Development Services
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="max-w-xl text-sm leading-7 text-[#837A88] sm:text-base sm:leading-8 lg:text-[17px]"
          >
            I focus on delivering modern web development solutions using
            current technologies and efficient development practices to build
            responsive, reliable, and user-friendly applications.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="max-w-xl text-sm leading-7 text-[#837A88] sm:text-base sm:leading-8 lg:text-[17px]"
          >
            From frontend development to deployment and maintenance, I aim to
            create solutions that meet project requirements and provide a
            smooth user experience.
          </motion.p>

          {/* Skill Bars */}
          <motion.div
            variants={containerVariants}
            className="mt-4 flex w-full flex-col gap-6"
          >
            {skills.map(({ name, level }) => (
              <motion.div
                key={name}
                variants={itemVariants}
                className="flex flex-col gap-2"
              >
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
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      ease: "easeOut",
                      delay: 0.15,
                    }}
                    className="h-full rounded-full bg-[#BD6724]"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Responsive Card Grid */}
        <motion.div
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid w-full grid-cols-2 gap-5 sm:grid-cols-2 sm:gap-6 lg:w-1/2 lg:items-start"
        >
          {pillars.map(({ title, icon, offsetOnDesktop }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              whileHover={{ y: -5 }}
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
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
