import Link from "next/link";
import { CiLocationOn, CiMail, CiPhone } from "react-icons/ci";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaFileWaveform } from "react-icons/fa6";
import ContactForm from "./ContactForm";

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

const socials = [
  { label: "Facebook", href: "#", icon: FaFacebookF },
  { label: "LinkedIn", href: "#", icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/IblameNavin", icon: FaGithub },
  { label: "Instagram", href: "#", icon: FaInstagram },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 mt-30">
      <div className="mx-auto w-full max-w-[1140px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BD6724] sm:text-sm">
            Contact
          </span>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-neutral-950 sm:text-4xl">
            Feel free to contact me <br className="hidden sm:inline" />
            if any assistance is needed <br className="hidden sm:inline" />
            in the future
          </h2>
        </div>

        {/* Form */}
        <div className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-8 rounded-xl border border-black/10 bg-white p-6 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.06)] sm:p-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-orange-500">
              <FaFileWaveform size={44} />
            </span>
            <h3 className="text-2xl font-semibold uppercase text-neutral-950 sm:text-3xl">
              Contact Us
            </h3>
            <p className="text-sm text-[#837A88] sm:text-[15px]">
              Please fill this form in a decent manner.
            </p>
          </div>

          <ContactForm />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {contactItems.map(({ label, value, href, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-black/10 text-2xl text-[#BD6724]">
                <Icon />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-neutral-950">{label}</h3>
                {href ? (
                  <a
                    href={href}
                    className="block truncate text-sm text-[#837A88] transition hover:text-neutral-950"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="truncate text-sm text-[#837A88]">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="bg-[#D27328] text-white">
        <div className="mx-auto flex w-full max-w-[1140px] flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <p className="text-center text-sm text-white/95 sm:text-left">
            Copyright © 2026. All rights reserved
          </p>
          <div className="flex items-center gap-5 text-base">
            {socials.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="transition hover:opacity-80"
              >
                <Icon />
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}