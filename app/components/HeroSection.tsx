import Image from "next/image";

const techStack = [
  { src: "/html.svg", alt: "html" },
  { src: "/css.svg", alt: "css" },
  { src: "/tailwindcss.svg", alt: "tailwind" },
  { src: "/React-icon.svg", alt: "react" },
  { src: "/firebase.svg", alt: "firebase" },
  { src: "/typescript.svg", alt: "typescript" },
  { src: "/nextdotjs.svg", alt: "next.js" },
];

export default function HeroSection() {
  return (
    <section id="home" className="scroll-mt-20  min-h-screen ">
      <div className="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
        <div className="flex min-h-[calc(100vh-2.5rem)] flex-col-reverse items-center justify-center gap-10 md:flex-row md:items-center md:gap-12 lg:gap-14">
          {/* Left Content */}
          <div className="flex w-full flex-col gap-6 md:w-[58%]">
            <h1 className="text-4xl font-bold leading-tight text-neutral-950 sm:text-5xl lg:text-6xl xl:text-7xl">
              WEB <br className="md:hidden" /> DEVELOPER
            </h1>
            <p className="max-w-lg text-left text-base leading-relaxed text-[#837A88] md:text-lg">
              Hi, I am Navin Ayer. A passionate Web Developer based in Chabahil,
              Kathmandu, working with a frontend team.
            </p>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-5 md:gap-6">
              <div className="w-fit shrink-0 border-b border-black/10 pb-3 sm:w-[175px] sm:border-r sm:border-b-0 sm:py-2 sm:pr-4 md:w-[185px]">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-600 sm:text-sm">
                  High knowledge on <br className="hidden sm:inline" /> softwares
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {techStack.map(({ src, alt }) => (
                  <button
                    key={alt}
                    type="button"
                    aria-label={alt}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 md:h-12 md:w-12 cursor-pointer"
                  >
                    <Image
                      src={src}
                      height={28}
                      width={28}
                      alt={alt}
                      className="h-5 w-5 object-contain sm:h-6 sm:w-6 md:h-7 md:w-7"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex w-full items-center justify-center md:w-[42%] md:justify-end  mt-15">
            <div className="aspect-square w-full max-w-[310px] overflow-hidden rounded-full sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px]">
              <Image
                src="/Me.jpeg"
                alt="Navin Ayer portrait"
                width={420}
                height={420}
                priority
                className="h-full w-full object-cover grayscale contrast-[1.05] transition-all duration-500 ease-in-out hover:grayscale-0 hover:contrast-100 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}