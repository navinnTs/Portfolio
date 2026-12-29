import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Movie Pilot",
    image: "/Portfolio/movie.png",
    href: "https://movie-pilot-ten.vercel.app/",
  },
  {
    title: "Firebase Contact App",
    image: "/Portfolio/contact.png",
    href: "https://firebase-contact-app-inky.vercel.app/",
  },
  {
    title: "Chatbot AI",
    image: "/Portfolio/chatbot.png",
    href: "https://react-final-project-pi.vercel.app/",
  },
  {
    title: "Dice Game",
    image: "/Portfolio/dice.png",
    href: "https://dice-game-phi-blond.vercel.app/",
  },
  {
    title: "Foody Zone",
    image: "/Portfolio/RoomRental.png",
    href: "https://room-rental-beige.vercel.app/",
  },
  {
    title: "Design Studio Landing",
    image: "/Portfolio/groth.png",
    href: "https://groth-site.vercel.app/",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="scroll-mt-20 py-16 lg:py-20 mt-30">
      <div className="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BD6724] sm:text-sm">
            Portfolio
          </span>
          <h2 className="text-3xl font-bold leading-tight text-neutral-950 sm:text-4xl">
            Each project is a unique <br className="hidden sm:inline" />
            piece of development
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ title, image, href }) => {
            const isExternal = href.startsWith("http");

            return (
              <Link
                key={title}
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-black/5 bg-white shadow-[0_8px_24px_-4px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_14px_30px_-6px_rgba(0,0,0,0.12)]"
              >
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}