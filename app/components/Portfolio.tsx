
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const projects = [
  {
    title: "Movie Pilot",
    description:
      "A movie browsing platform to explore movies and discover what's currently showing.",
    image: "/Portfolio/movie.png",
    href: "https://movie-pilot-ten.vercel.app/",
  },
  {
    title: "Firebase Contact App",
    description:
      "A contact management application with Firebase integration for storing and managing contacts.",
    image: "/Portfolio/contact.png",
    href: "https://firebase-contact-app-inky.vercel.app/",
  },
  {
    title: "Chatbot AI",
    description:
      "An interactive AI chatbot built to provide conversational responses through a clean interface.",
    image: "/Portfolio/chatbot.png",
    href: "https://react-final-project-pi.vercel.app/",
  },
  {
    title: "Dice Game",
    description:
      "A simple interactive dice game with random outcomes and an engaging user interface.",
    image: "/Portfolio/dice.png",
    href: "https://dice-game-phi-blond.vercel.app/",
  },
  {
    title: "Room Rental",
    description:
      "A web application project featuring responsive layouts and user-friendly navigation.",
    image: "/Portfolio/RoomRental.png",
    href: "https://room-rental-beige.vercel.app/",
  },
  {
    title: "Design Studio Landing",
    description:
      "A modern landing page focused on clean design, typography, and responsive layouts.",
    image: "/Portfolio/groth.png",
    href: "https://groth-site.vercel.app/",
  },
];

// Section entrance animation
const headingVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut" as const,
    },
  },
};

// Staggered project cards
const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.22,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: "easeOut" as const,
    },
  },
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="mt-20">
      <div className="mx-auto w-full max-w-[1140px] px-4 sm:px-6">

        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-2"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BD6724] sm:text-sm">
            Portfolio
          </span>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            Each project is a unique{" "}
            <br className="hidden sm:inline" />
            piece of development
          </h2>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:grid-cols-2 md:gap-8 lg:grid-cols-3"
        >
          {projects.map(({ title, description, image, href }) => (
            <motion.div key={title} variants={cardVariants}>
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} project`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-black/5 bg-white shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-6px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BD6724]"
              >
                {/* Project Image */}
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex translate-y-full flex-col justify-end bg-gradient-to-t from-[#792D24]/95 via-[#BD5038]/85 to-[#D27328]/40 p-5 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-6">
                  <h3 className="translate-y-4 text-xl font-bold text-white opacity-0 transition-all duration-500 delay-100 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:text-2xl">
                    {title}
                  </h3>

                  <p className="mt-2 translate-y-4 text-sm leading-6 text-white/90 opacity-0 transition-all duration-500 delay-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:text-base">
                    {description}
                  </p>

                  <span className="mt-4 translate-y-4 text-xs font-semibold uppercase tracking-widest text-white opacity-0 transition-all duration-500 delay-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    View Project →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
