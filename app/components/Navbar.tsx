'use client'

import Image from "next/image";
import Logo from "@/public/Logo.png";
import { useState, useEffect } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const [activeSection, setActiveSection] = useState("home");

useEffect(() => {
  const sections = document.querySelectorAll("section[id]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    {
      // rootMargin: "-20% 0px -60% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-[0_8px_12px_-6px_rgba(0,0,0,0.08)]">
      <nav className="mx-auto flex h-20 w-full max-w-[1140px] items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <a href="#home" onClick={closeMenu} className="shrink-0">
          <Image
            src={Logo}
            alt="Navin Ayer logo"
            width={150}
            height={60}
            className="h-auto w-24 object-contain sm:w-28"
            priority
          />
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className={`relative pb-1 text-sm font-medium text-neutral-900
  after:absolute after:bottom-0 after:left-0 after:h-0.5
  after:bg-[#BD6724] after:transition-all after:duration-300
  after:ease-in-out lg:text-base
  ${activeSection === href.slice(1) ? "after:w-full" : "after:w-0 hover:after:w-full"}
`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={toggle}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-md text-neutral-900 md:hidden"
        >
          {isOpen ? <IoMdClose size={26} /> : <RxHamburgerMenu size={26} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <ul
        className={`fixed top-20 right-0 z-40 flex h-[calc(100vh-5rem)] w-full flex-col items-center pt-24 gap-8 overflow-y-auto bg-white text-xl font-medium text-neutral-900 transition-transform duration-500 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
      >
        {navLinks.map(({ label, href }) => (
          <li key={href} className="">
            <a
              href={href}
              onClick={closeMenu}
              className={`font-medium text-neutral-900
  ${activeSection === href.slice(1) ? "text-orange-500" : ""}
transition hover:text-[#BD6724]`}     
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}