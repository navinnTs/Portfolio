
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "motion/react";
import { FaRegStar, FaStar } from "react-icons/fa";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";

const testimonials = [
  {
    name: "Sworoop Dangol",
    role: "Freelancer",
    quote:
      "The quality of the design is very high, and with a bit of knowledge about HTML and CSS also very easy to customize. Overall a good design, supportive team, that I am quite happy with. Really appreciate that.",
    image: "/default-profile-11.png",
    rating: 5,
  },
  {
    name: "Sagar Dhami",
    role: "Maxlink IT Solutions Pvt. Ltd",
    quote:
      "I rarely like to write reviews, but the developer truly deserve a standing ovation for their customer support, customisation and most importantly, friendliness and professionalism. Very satisfying!!!",
    image: "/default-profile-11.png",
    rating: 5,
  },
  {
    name: "Roshan Mandal",
    role: "Product Maintainer",
    quote:
      "Fast turnaround on UI polish and responsive layouts. Every component came in clean, structured, and easy to wire up with our backend.",
    image: "/default-profile-11.png",
    rating: 5,
  },
  {
    name: "Bidur Magar",
    role: "Frontend Lead",
    quote:
      "Strong attention to spacing, typography, and edge-case states. Collaborating across features felt smooth from day one.",
    image: "/default-profile-11.png",
    rating: 4,
  },
];

export default function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const current = testimonials[activeIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection("next");
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setDirection("prev");
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setDirection("next");
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="testimonials" className="mt-20">
        <div className="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
          <div className="relative flex flex-col items-center justify-center">

            {/* Background Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="w-full select-none text-center text-[clamp(2.2rem,9vw,4rem)] font-bold leading-none whitespace-nowrap text-[#EEEEEE] sm:text-6xl md:-mb-7 md:text-[96px] lg:-mb-11 lg:text-[136px] xl:-mb-12 xl:text-[156px]"
            >
              Testimonials
            </motion.h2>

            {/* Testimonial Card */}
            <div
              key={activeIndex}
              className={`relative z-10 mt-6 w-full max-w-4xl rounded-xl border border-black/10 bg-white p-5 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] sm:p-8 md:mt-0 md:p-10 lg:p-12 ${
                direction === "next"
                  ? "animate-slide-in-right"
                  : "animate-slide-in-left"
              }`}
            >
              <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-8 lg:gap-10">

                {/* Profile Image */}
                <div className="shrink-0">
                  <Image
                    src={current.image}
                    alt={current.name}
                    height={200}
                    width={200}
                    className="h-28 w-28 rounded-full border border-black/5 bg-[#F9F9F9] object-cover sm:h-36 sm:w-36 md:h-40 md:w-40 lg:h-48 lg:w-48"
                  />
                </div>

                {/* Description */}
                <div className="flex w-full flex-col items-center gap-4 text-center md:items-start md:gap-5 md:text-left">

                  {/* Star Rating */}
                  <div
                    className="flex gap-2 text-[#BD6724]"
                    aria-label={`${current.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, idx) =>
                      idx < current.rating ? (
                        <FaStar key={idx} />
                      ) : (
                        <FaRegStar key={idx} />
                      )
                    )}
                  </div>

                  {/* Quote */}
                  <p className="max-w-lg text-sm leading-7 text-[#837A88] italic sm:text-base sm:leading-8 lg:text-[17px]">
                    &quot;{current.quote}&quot;
                  </p>

                  {/* Details */}
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-neutral-950 sm:text-lg lg:text-xl">
                      {current.name}
                    </h3>

                    <p className="text-xs uppercase tracking-wider text-orange-500 sm:text-sm">
                      {current.role}
                    </p>
                  </div>

                  {/* Navigation Arrows */}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/10 text-xl text-gray-600 transition hover:border-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD6724]"
                    >
                      <MdOutlineKeyboardArrowLeft />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/10 text-xl text-gray-600 transition hover:border-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD6724]"
                    >
                      <MdOutlineKeyboardArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
