"use client";

import { useState } from "react";
import Image from "next/image";
import { FaRegStar, FaStar } from "react-icons/fa";
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";

const testimonials = [
  {
    name: "Hiren Gohel",
    role: "Freelancer",
    quote: "“The quality of the design is very high, and with a bit of knowledge about HTML and CSS also very easy to customize. Overall a good design, supportive team, that I am quite happy with. Really appreciate that.”",
    image: "/default-profile-11.png",
    rating: 5,
  },
  {
    name: "Piyush Nathani",
    role: "Maxlink IT Solutions Pvt. Ltd",
    quote: "“I rarely like to write reviews, but the developer truly deserve a standing ovation for their customer support, customisation and most importantly, friendliness and professionalism. Very satisfying!!!”",
    image: "/default-profile-11.png",
    rating: 5,
  },
  {
    name: "Roshan Mandal",
    role: "Product Maintainer",
    quote: "“Fast turnaround on UI polish and responsive layouts. Every component came in clean, structured, and easy to wire up with our backend.”",
    image: "/default-profile-11.png",
    rating: 5,
  },
  {
    name: "Anisha Shrestha",
    role: "Frontend Lead",
    quote: "“Strong attention to spacing, typography, and edge-case states. Collaborating across features felt smooth from day one.”",
    image: "/default-profile-11.png",
    rating: 4,
  },
];

export default function Testimonial () {
    const [activeIndex, setActiveIndex] = useState(0);
    const current = testimonials[activeIndex];
    const isFirst = activeIndex === 0;
    const isLast = activeIndex === testimonials.length - 1;

    const handlePrev = () => {
        if (!isFirst) setActiveIndex((prev) => prev - 1);
    };

    const handleNext = () => {
        if (!isLast) setActiveIndex((prev) => prev + 1);
    };

    return (
      <section id="testimonials" className="scroll-mt-20 py-16 lg:py-20 mt-20">
        <div className="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
          <div className="relative flex flex-col items-center justify-center">
            <h2 className="w-full text-center text-4xl font-bold leading-none whitespace-nowrap text-[#EEEEEE] select-none sm:text-6xl md:-mb-7 md:text-[96px] lg:-mb-11 lg:text-[136px] xl:-mb-12 xl:text-[156px]">
              Testimonials
            </h2>

            {/* Card */}
            <div className="relative z-10 mt-6 w-full max-w-4xl rounded-xl border border-black/10 bg-white p-6 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] sm:p-10 md:mt-0 md:p-12">
              <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-10">
                {/* Profile Image */}
                <div className="shrink-0">
                  <Image
                    src={current.image}
                    alt={current.name}
                    height={200}
                    width={200}
                    className="h-32 w-32 rounded-full border border-black/5 bg-[#F9F9F9] object-cover sm:h-40 sm:w-40 md:h-44 md:w-44 lg:h-48 lg:w-48"
                  />
                </div>

                {/* Description */}
                <div className="flex w-full flex-col items-center gap-5 text-center md:items-start md:text-left">
                  {/* Star icons */}
                  <div className="flex gap-2 text-[#BD6724]">
                    {Array.from({ length: 5 }, (_, idx) =>
                      idx < current.rating ? (
                        <FaStar key={idx} />
                      ) : (
                        <FaRegStar key={idx} />
                      )
                    )}
                  </div>

                  {/* Quote */}
                  <p className="max-w-lg text-[15px] leading-relaxed text-[#837A88] italic">
                    {current.quote}
                  </p>

                  {/* Details */}
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-lg font-bold text-neutral-950">
                      {current.name}
                    </h3>
                    <p className="text-sm uppercase tracking-wider text-orange-500">
                      {current.role}
                    </p>
                  </div>

                  {/* Navigation Arrows */}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      disabled={isFirst}
                      aria-label="Previous testimonial"
                      className={`flex h-10 w-10 items-center justify-center rounded-full border text-xl transition ${
                        isFirst
                          ? "cursor-not-allowed border-black/5 bg-gray-50 text-gray-300"
                          : "cursor-pointer border-black/10 text-gray-600 hover:border-black/25"
                      }`}
                    >
                      <MdOutlineKeyboardArrowLeft />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={isLast}
                      aria-label="Next testimonial"
                      className={`flex h-10 w-10 items-center justify-center rounded-full border text-xl transition ${
                        isLast
                          ? "cursor-not-allowed border-black/5 bg-gray-50 text-gray-300"
                          : "cursor-pointer border-black/10 text-gray-600 hover:border-black/25"
                      }`}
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
    );
}