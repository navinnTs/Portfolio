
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

export default function Contact() {
  return (
    <section
      id="contact"
      className="mt-20 scroll-mt-20 pt-4 sm:mt-24 lg:mt-28"
    >
      <div className="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center">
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
        </div>

        {/* Contact Form Card */}
        <div className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-7 rounded-xl border border-black/10 bg-white p-5 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.06)] sm:mt-10 sm:gap-8 sm:p-8">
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
        </div>

        {/* Contact Information */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:gap-8">
          {contactItems.map(({ label, value, href, icon: Icon }) => (
            <div key={label} className="flex min-w-0 items-center gap-3 sm:gap-4">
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
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </section>
  );
}
