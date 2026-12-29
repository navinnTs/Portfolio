
import Link from "next/link";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import CurrentYear from "./CurrentYear";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596856902682",
    icon: FaFacebookF,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/navin-ayer-72854231b/",
    icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/navinnTs",
    icon: FaGithub,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/navinn_ar/",
    icon: FaInstagram,
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#D27328] text-white sm:mt-24 lg:mt-28">
      <div className="mx-auto flex w-full max-w-[1140px] flex-col items-center justify-between gap-5 px-4 py-7 sm:flex-row sm:gap-4 sm:px-6 sm:py-8">
        {/* Copyright */}
        <p className="text-center text-xs leading-6 text-white/95 sm:text-left sm:text-sm">
          Copyright © <CurrentYear />. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-5 sm:gap-6">
          {socials.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full text-base transition duration-200 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-lg"
            >
              <Icon />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
