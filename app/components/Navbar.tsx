
"use client";

import Image from "next/image";
import Logo from "@/public/Logo.png";
import { useState, useEffect, useRef } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Portfolio", id: "portfolio" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const [isVisible, setIsVisible] = useState(true);
const lastScrollY = useRef(0);

  const toggle = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Scroll to the selected section without changing the URL
  const handleNavigation = (id: string) => {
    const section = document.getElementById(id);

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    closeMenu();
  };

  // Detect the currently visible section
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
        rootMargin: "-20% 0px -60% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);


  useEffect(() => {
  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    // Keep navbar visible when mobile drawer is open
    if (isOpen) {
      setIsVisible(true);
      lastScrollY.current = currentScrollY;
      return;
    }

    // Always show navbar near the top
    if (currentScrollY < 80) {
      setIsVisible(true);
    }
    // Scrolling down: hide navbar
    else if (currentScrollY > lastScrollY.current + 5) {
      setIsVisible(false);
    }
    // Scrolling up: show navbar
    else if (currentScrollY < lastScrollY.current - 5) {
      setIsVisible(true);
    }

    lastScrollY.current = currentScrollY;
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, [isOpen]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-[0_8px_12px_-6px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-in-out ${
    isVisible ? "translate-y-0" : "-translate-y-full"
  }`}>
      <nav className="mx-auto flex h-20 w-full max-w-[1140px] items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavigation("home")}
          className="shrink-0"
        >
          <Image
            src={Logo}
            alt="Navin Ayer logo"
            width={150}
            height={60}
            className="h-auto w-24 object-contain sm:w-28"
            priority
          />
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ label, id }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => handleNavigation(id)}
                className={`relative cursor-pointer pb-1 text-sm font-medium text-neutral-900 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#BD6724] after:transition-all after:duration-300 after:ease-in-out lg:text-base ${
                  activeSection === id
                    ? "after:w-full"
                    : "after:w-0 hover:after:w-full"
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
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
        className={`fixed top-20 right-0 z-40 flex h-[calc(100vh-5rem)] w-full flex-col items-center gap-8 overflow-y-auto bg-white pt-24 text-xl font-medium text-neutral-900 transition-transform duration-500 ease-in-out md:hidden ${
          isOpen
            ? "translate-x-0"
            : "pointer-events-none translate-x-full"
        }`}
      >
        {navLinks.map(({ label, id }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => handleNavigation(id)}
              className={`font-medium transition hover:text-[#BD6724] ${
                activeSection === id ? "text-[#BD6724]" : ""
              }`}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </header>
  );
}
