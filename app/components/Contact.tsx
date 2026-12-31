
"use client";

import { motion } from "motion/react";
import { CiLocationOn, CiMail, CiPhone } from "react-icons/ci";
import { FaFileWaveform } from "react-icons/fa6";
import ContactForm from "./ContactForm";
import Footer from "./Footer";

const contactItems = [
  {
    label: "Location",
    value: "Chabahil, Kathmandu, Nepal",
    href: undefined,
    icon: CiLocationOn,
  },
  {
    label: "Phone",
    value: "+977 9805741978",
    href: "tel:+9779805741978",
    icon: CiPhone,
  },
  {
    label: "Mail",
    value: "ayernavin11@gmail.com",
    href: "mailto:ayernavin11@gmail.com",
    icon: CiMail,
  },
];

// Section heading animation
const headingVariants = {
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

// Contact form animation
const formVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

// Contact information stagger animation
const contactContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const contactItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function Contact() {
  return (
    <section id="contact" className="mt-20">
      <div className="mx-auto w-full max-w-[1140px] px-4 sm:px-6">

        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BD6724] sm:text-sm">
            Get In Touch
          </span>

          <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            Feel free to contact me{" "}
            <br className="hidden sm:inline" />
            if any assistance is needed{" "}
            <br className="hidden sm:inline" />
            in the future
          </h2>
        </motion.div>

        {/* Contact Form Card */}
        <motion.div
          variants={formVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-7 rounded-xl border border-black/10 bg-white p-5 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.06)] sm:mt-10 sm:gap-8 sm:p-8"
        >
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-orange-500">
              <FaFileWaveform className="text-4xl sm:text-5xl" />
            </span>

            <h3 className="text-xl font-semibold uppercase text-neutral-950 sm:text-2xl lg:text-3xl">
              Contact Us
            </h3>

            <p className="text-xs leading-6 text-[#837A88] sm:text-sm lg:text-[15px]">
              Please fill this form in a decent manner.
            </p>
          </div>

          <ContactForm />
        </motion.div>

        {/* Contact Information */}
        <motion.div
          variants={contactContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:gap-8"
        >
          {contactItems.map(({ label, value, href, icon: Icon }) => (
            <motion.div
              key={label}
              variants={contactItemVariants}
              className="flex min-w-0 items-center gap-3 sm:gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/10 text-2xl text-[#BD6724] sm:h-14 sm:w-14">
                <Icon />
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-bold text-neutral-950 sm:text-sm">
                  {label}
                </h3>

                {href ? (
                  <a
                    href={href}
                    className="block break-all text-xs leading-6 text-[#837A88] transition hover:text-neutral-950 sm:text-sm sm:break-normal"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-xs leading-6 text-[#837A88] sm:text-sm">
                    {value}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </section>
  );
}
