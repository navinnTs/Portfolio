
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";

const highlights = [
  "Building responsive and user-friendly web interfaces.",
  "Creating reusable components with React and Next.js.",
  "Writing clean, maintainable code while continuously learning modern web technologies.",
];

// Parent animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Individual element animation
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

// Portrait animation
const portraitVariants = {
  hidden: { opacity: 0, x: -35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function About() {
  const [showCVModal, setShowCVModal] = useState(false);

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/MyResume.pdf";
    link.download = "Navin_Ayer_CV.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setShowCVModal(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="">
        <div className="mx-auto mt-10 w-full max-w-[1140px] px-4 sm:mt-10 sm:px-6 md:mt-0">
          <div className="flex flex-col gap-12 md:flex-row md:items-center md:gap-12 lg:gap-20">

            {/* Left: Portrait + Experience Badge */}
            <motion.div
              variants={portraitVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative mx-auto w-full max-w-[400px] md:mx-0 md:w-[44%] md:max-w-none md:shrink-0 lg:max-w-[460px]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl md:aspect-auto md:h-[460px] lg:h-[540px] xl:h-[580px]">
                <Image
                  src="/Me.jpeg"
                  alt="Navin Ayer portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 44vw, 460px"
                  className="cursor-pointer object-cover object-top"
                />
              </div>

              {/* Rotating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="absolute right-3 bottom-3 z-10 flex h-28 w-28 items-center justify-center rounded-full border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.08)] sm:right-5 sm:bottom-5 sm:h-32 sm:w-32 md:-right-7 md:bottom-4 lg:-right-12 lg:h-40 lg:w-40"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="h-full w-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none"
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
                      PASSION FOR BUILDING MODERN WEB EXPERIENCES.
                    </textPath>
                  </text>
                </svg>

                <span className="absolute text-3xl font-bold text-[#BD6724] sm:text-4xl lg:text-5xl">
                  &lt;/&gt;
                </span>
              </motion.div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="flex min-w-0 flex-1 flex-col"
            >
              <motion.span
                variants={itemVariants}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BD6724] sm:text-sm"
              >
                About Me
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="mt-2 text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl"
              >
                Web Developer
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="mt-5 text-sm leading-7 text-[#837A88] sm:mt-6 sm:text-base sm:leading-8 lg:text-[17px]"
              >
                I am a passionate Frontend Developer and currently working as
                an intern, continuously improving my skills through real-world
                projects and hands-on experience. I enjoy building clean,
                responsive, and user-friendly web interfaces using modern
                technologies like React and Next.js.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="mt-4 text-sm leading-7 text-[#837A88] sm:mt-5 sm:text-base sm:leading-8 lg:text-[17px]"
              >
                I focus on building responsive, reusable, and user-friendly web
                experiences:
              </motion.p>

              {/* Highlights */}
              <motion.ul
                variants={containerVariants}
                className="mt-4 flex flex-col gap-3 text-sm leading-7 text-[#837A88] sm:text-base sm:leading-7 lg:text-[17px]"
              >
                {highlights.map((item) => (
                  <motion.li
                    key={item}
                    variants={itemVariants}
                    className="flex items-start gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 font-semibold text-[#BD6724]"
                    >
                      -
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>

              {/* Signature */}
              <motion.div
                variants={itemVariants}
                className="mt-7 sm:mt-8"
              >
                <Image
                  src="/Logo.png"
                  alt="Navin Ayer signature"
                  width={180}
                  height={72}
                  className="h-auto w-32 object-contain sm:w-40 lg:w-44"
                />
              </motion.div>

              {/* CV Buttons */}
              <motion.div
                variants={itemVariants}
                className="mt-6 flex w-full flex-col gap-3 min-[400px]:flex-row sm:gap-4"
              >
                <a
                  href="/MyResume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[#BD6724] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#a6581c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BD6724] min-[400px]:w-auto sm:px-8 sm:py-3.5 sm:text-base"
                >
                  Show CV
                </a>

                <button
                  onClick={() => setShowCVModal(true)}
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-lg border border-[#BD6724] px-6 py-3 text-sm font-medium text-[#BD6724] transition hover:bg-[#BD6724] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BD6724] min-[400px]:w-auto sm:px-8 sm:py-3.5 sm:text-base"
                >
                  Download CV
                </button>
              </motion.div>

            </motion.div>
          </div>
        </div>

        {/* CV Confirmation Modal */}
        {showCVModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cv-modal-title"
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            >
              <h2
                id="cv-modal-title"
                className="text-xl font-bold text-neutral-900 sm:text-2xl"
              >
                Download CV?
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Are you sure you want to download my CV? The PDF file will be
                saved to your device.
              </p>

              <div className="mt-7 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCVModal(false)}
                  className="cursor-pointer rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCV}
                  className="cursor-pointer rounded-lg bg-[#BD6724] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#a9581c]"
                >
                  Download CV
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </MotionConfig>
  );
}
