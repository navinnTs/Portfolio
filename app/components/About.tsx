"use client";

import Image from "next/image";

const highlights = [
  "technology is supported by Facebook.",
  "a lot of third-party plugins and components.",
  "very good performance when comparing with other cross-platform frameworks.",
];

export default function About() {
  return (
    <section className="mx-auto mt-16 max-w-[1140px] px-4 ">
      <div className="flex flex-col gap-12 md:flex-row md:items-start md:gap-10 lg:gap-14 ">
        {/* Left: Portrait + Overlapping Badge */}
        <div className="relative w-full md:w-[44%] md:shrink-0">
          <div className="relative h-[640px] w-full overflow-hidden rounded-2xl sm:h-[740px]">
            <Image
              src="/AboutBoyImg.avif"
              alt="Navin Ayer portrait"
              fill
              sizes="(max-width: 768px) 100vw, 44vw"
              className="object-cover object-top grayscale contrast-[1.05]"
            />
          </div>

          {/* Rotating Experience Badge */}
          <div className="absolute right-3 -bottom-10 z-10 flex h-36 w-36 items-center justify-center rounded-full border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.08)] sm:h-44 sm:w-44 md:-right-12 md:bottom-2 lg:-right-16">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full animate-[spin_14s_linear_infinite]"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="aboutCirclePath"
                  d="M 60, 60 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                />
              </defs>
              <text
                fill="#737373"
                fontSize="5.4"
                letterSpacing="1.6"
                className="uppercase"
              >
                <textPath
                  href="#aboutCirclePath"
                  startOffset="4%"
                  textLength="205"
                  lengthAdjust="spacing"
                >
                  YEARS OF BEST AND SUCCESSFUL WORK EXPERIENCE.
                </textPath>
              </text>
            </svg>

            <span className="absolute text-4xl font-bold text-[#1f7a4c] sm:text-5xl">
              4
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-1 flex-col pt-4 md:py-8 md:pl-6 lg:pl-10">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#BD6724] uppercase sm:text-sm">
            About Me
          </span>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
            Web Developer
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#837A88]">
            I am a passionate Web Developer, and I am incredibly committed to
            my work. Over the course of four years as a professional web
            developer, I have gained the required skills and knowledge to help
            you with your project.
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#837A88]">
            I am focused on React technologies which bring a lot of benefits to
            my clients:
          </p>

          <ul className="mt-4 flex max-w-xl flex-col gap-2.5 text-base text-[#837A88]">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="leading-relaxed">
                  -
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Image
              src="/Logo.png"
              alt="Navin Ayer signature"
              width={180}
              height={72}
              className="h-auto w-36 object-contain sm:w-44"
            />
          </div>

          <div className="mt-6">
            <button
              type="button"
              className="rounded-lg bg-[#BD6724] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-[#a6581c] sm:text-base"
            >
              Download CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}