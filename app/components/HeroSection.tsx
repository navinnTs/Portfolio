
"use client";

import Image from "next/image";
import { motion, MotionConfig } from "motion/react";

const techStack = [
  { src: "/html.svg", alt: "Html" },
  { src: "/css.svg", alt: "CSS" },
  { src: "/tailwindcss.svg", alt: "Tailwind" },
  { src: "/React-icon.svg", alt: "React" },
  { src: "/firebase.svg", alt: "Firebase" },
  { src: "/typescript.svg", alt: "Typescript" },
  { src: "/nextdotjs.svg", alt: "Next.js" },
];

// Parent animation: controls the sequence of its children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
    },
  },
};

// Individual elements: fade in and move upwards
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

// Slightly faster stagger for the technology icons
const iconContainerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const iconVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

export default function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="relative min-h-screen min-[360px]:py-22 sm:mt-0 sm:py-0"
      >
        <div className="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
          <div className="flex min-h-[calc(100vh-2.5rem)] flex-col-reverse items-center justify-center gap-10 md:flex-row md:items-center md:gap-12 lg:gap-14">

            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex w-full flex-col gap-6 md:w-[58%]"
            >
              <motion.h1
                variants={itemVariants}
                className="text-4xl font-bold leading-tight text-neutral-950 sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                WEB <br className="md:hidden" /> DEVELOPER
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="max-w-lg text-left text-base leading-relaxed text-[#837A88] md:text-lg"
              >
                Hi, I am Navin Ayer. A passionate Web Developer based in
                Chabahil, Kathmandu, working with a frontend team.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-5 md:gap-6"
              >
                <div className="w-fit shrink-0 border-b border-black/10 pb-3 sm:w-[175px] sm:border-r sm:border-b-0 sm:py-2 sm:pr-4 md:w-[185px]">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-600 sm:text-sm">
                    High knowledge on <br className="hidden sm:inline" />{" "}
                    softwares
                  </p>
                </div>

                {/* Tech Stack Icons */}
                <motion.div
                  variants={iconContainerVariants}
                  className="flex flex-wrap items-center gap-2.5 sm:gap-3"
                >
                  {techStack.map(({ src, alt }) => (
                    <motion.div
                      key={alt}
                      variants={iconVariants}
                      whileHover={{ y: -3 }}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] md:h-12 md:w-12"
                    >
                      <Image
                        src={src}
                        height={28}
                        width={28}
                        alt={alt}
                        className="h-5 w-5 object-contain sm:h-6 sm:w-6 md:h-7 md:w-7"
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Content - Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.25,
                ease: "easeOut",
              }}
              className="flex w-full items-center justify-center md:w-[42%] md:justify-end"
            >
              <div className="aspect-square w-full max-w-[380px] overflow-hidden rounded-full sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px]">
                <Image
                  src="/Me.jpeg"
                  alt="Navin Ayer portrait"
                  width={420}
                  height={420}
                  priority
                  className="h-full w-full cursor-pointer object-cover"
                />
              </div>
            </motion.div>

          </div>
        </div>

        {/* Animated Tech Stack Marquee */}
        <div className="absolute bottom-0 left-0 w-full border-black/5 bg-white/50 py-5 backdrop-blur-sm md:bottom-15">
          <div className="marquee-mask mx-auto w-full max-w-[1140px] overflow-hidden px-4 sm:px-6">
            <div className="marquee-track flex w-max items-center will-change-transform">
              {[0, 1, 2, 3].map((group) => (
                <div
                  key={group}
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
                >
                  {techStack.map(({ src, alt }) => (
                    <div
                      key={`${group}-${alt}`}
                      className="flex cursor-pointer items-center gap-3 opacity-80 transition duration-300 hover:opacity-100"
                    >
                      <Image
                        src={src}
                        alt=""
                        width={30}
                        height={30}
                        className="h-7 w-7 object-contain sm:h-8 sm:w-8"
                      />

                      <span className="whitespace-nowrap text-sm font-semibold text-[#BD6724] sm:text-base">
                        {alt}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          .marquee-mask {
            -webkit-mask-image: linear-gradient(
              to right,
              transparent 0%,
              black 10%,
              black 90%,
              transparent 100%
            );
            mask-image: linear-gradient(
              to right,
              transparent 0%,
              black 10%,
              black 90%,
              transparent 100%
            );
          }

          .marquee-track {
            animation: marquee 17s linear infinite;
          }

          .marquee-track:hover {
            animation-play-state: paused;
          }

          @keyframes marquee {
            from {
              transform: translate3d(0, 0, 0);
            }

            to {
              transform: translate3d(-25%, 0, 0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .marquee-track {
              animation: none;
            }
          }
        `}</style>
      </section>
    </MotionConfig>
  );
}
