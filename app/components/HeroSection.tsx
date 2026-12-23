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
    <div className="mx-auto mt-15 max-w-[1140px] px-4 md:mt-0 md:flex md:min-h-[calc(100vh-4rem)] md:items-start md:pt-40">
      <div className="mx-auto flex w-full flex-col gap-8 md:flex-row md:items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-6 md:w-[60%]">
          <h1 className="text-5xl font-bold leading-tight sm:text-3xl md:text-5xl lg:text-7xl">
            WEB <br className="md:hidden" /> DEVELOPER
          </h1>
          <p className="text-left text-[#837A88] [word-spacing:3.5px] md:w-[80%] md:text-[18px]">
            Hi, I am Navin Ayer. A passionate Web Developer based In Chabahil,
            Kathmandu. and working with a frontend team.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5 md:gap-6">
  <div className="w-fit shrink-0 border-b border-black/10 pb-2 sm:w-[175px] sm:border-r sm:border-b-0 sm:py-2 sm:pr-4 md:w-[190px]">
    <p className="text-xs uppercase tracking-wider text-gray-600 sm:text-[13px] md:text-[14px]">
      High knowledge on <br className="hidden sm:inline" /> softwares
    </p>
  </div>

  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
    {techStack.map(({ src, alt }) => (
      <button
        key={alt}
        type="button"
        aria-label={alt}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 sm:h-11 sm:w-11 md:h-12 md:w-12"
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
        <div className="flex items-center justify-center md:w-[40%]">
          <div className="aspect-square w-80 overflow-hidden rounded-full md:max-w-[420px] md:w-full">
            <Image
              src="/MyPic.avif"
              alt="MyPic"
              width={420}
              height={420}
              className="h-full w-full object-cover grayscale contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}