import { NavLink } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/custom/Navbar";

const cardThemes = [
  {
    bg: "bg-black",
    border: "border-pink-400",
    text: "text-white",
  },
];

const tiltClasses = [
  "-rotate-6 -translate-y-2",
  "-rotate-3",
  "rotate-2",
  "rotate-6 -translate-y-3",
];

type ProjectItem = (typeof projects)[number];

const CardRibbon = ({
  items,
  getLink,
  offset = 0,
}: {
  items: ProjectItem[];
  getLink?: (item: ProjectItem) => string | undefined;
  offset?: number;
}) => (
  <div className="mt-16 flex flex-wrap items-start justify-center gap-10">
    {items.map((item, index) => {
      const theme = cardThemes[0];
      const tilt = tiltClasses[(offset + index) % tiltClasses.length];
      const content = (
        <Card
          className={`h-80 w-52 overflow-hidden rounded-[1.75rem] border ${theme.bg} ${theme.border} ${theme.text} shadow-[0_20px_50px_rgba(10,10,10,0.35)]`}
        >
          <CardContent className="relative flex h-full flex-col justify-between p-4">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-[1.1rem] border border-white/10">
                <img src={item.cover} alt={item.title} className="h-28 w-full object-cover" />
              </div>

              <div className="space-y-2 text-[0.6rem] uppercase tracking-[0.16em]">
                <p className="opacity-80">{item.year}</p>
                <p className="font-semibold leading-snug">{item.title}</p>
              </div>
            </div>

            <p className="text-[0.62rem] leading-relaxed uppercase tracking-[0.18em] opacity-80">
              {item.shortDescription}
            </p>

            <div className="flex flex-wrap gap-1 text-[0.5rem] uppercase tracking-[0.14em] opacity-70">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </CardContent>
        </Card>
      );

      const wrapperClasses = `relative transition duration-300 hover:rotate-0 hover:-translate-y-4 focus-visible:outline-black ${tilt}`;
      const link = getLink?.(item);
      return link ? (
        <NavLink key={item.id} to={link} className={wrapperClasses}>
          {content}
        </NavLink>
      ) : (
        <div key={item.id} className={wrapperClasses}>
          {content}
        </div>
      );
    })}
  </div>
);

export const Works = () => {
  const digitalProjects = projects.filter((project) => project.category === "digital");
  const editorialProjects = projects.filter((project) => project.category === "editorial");

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar />
      <main className="relative min-h-screen overflow-hidden px-4 py-10 md:px-12 lg:px-20">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-white via-[#ffeaf4] to-white" />
        <div className="pointer-events-none absolute -top-10 left-8 h-52 w-52 rounded-full bg-[#ffd6ec] blur-3xl opacity-70" />
        <div className="pointer-events-none absolute top-32 right-16 h-64 w-64 rounded-full bg-[#ffd6ec]/70 blur-3xl opacity-80" />

        <div className="text-[0.58rem] uppercase tracking-[0.18em] md:text-xs md:tracking-[0.18em]">
          <span>Índice de proyectos</span>
        </div>

        <div className="mt-10 flex flex-col gap-4 text-center">
          <p className="text-[0.6rem] uppercase tracking-[0.18em] text-neutral-500 sm:text-xs sm:tracking-[0.18em]">
            CURADURÍA · UX / UI · INTERACCIÓN
          </p>
          <h1 className="text-[clamp(1.55rem,9vw,4rem)] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em]">
            PROYECTOS DIGITALES
          </h1>
          <p className="text-xs uppercase tracking-[0.1em] text-neutral-600 sm:text-sm sm:tracking-[0.2em]">
            Proyectos centrados en diseño visual, interacción y estructura digital.
          </p>
        </div>

        <CardRibbon items={digitalProjects} getLink={(item) => `/works/${item.id}`} />

        <div className="mt-20 flex flex-col gap-4 text-center">
          <p className="text-[0.6rem] uppercase tracking-[0.18em] text-neutral-500 sm:text-xs sm:tracking-[0.18em]">
            Impresos · Epubs · Zines
          </p>
          <h2 className="text-[clamp(1.45rem,8vw,3.5rem)] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em]">
            PROYECTOS EDITORIALES
          </h2>
          <p className="text-xs uppercase tracking-[0.1em] text-neutral-600 sm:text-sm sm:tracking-[0.2em]">
            Selección de proyectos académicos y personales en formato editorial.
          </p>
        </div>

        <CardRibbon items={editorialProjects} getLink={(item) => `/works/${item.id}`} offset={1} />
      </main>
    </div>
  );
};
