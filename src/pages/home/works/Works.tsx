import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { projects } from "@/data/projects";

const featuredCards = [
  {
    id: "archivo-de-los-sentires",
    description: "Experiencia web en pixel art que invita a explorar tres espacios emocionales mediante objetos e interacciones",
    tags: ["Diseño de interacción", "JavaScript", "p5.js"],
  },
  {
    id: "rem",
    description: "Proyecto sobre los sueños que combina un libro experimental, una publicación en EPUB y realidad aumentada",
    tags: ["Diseño editorial", "EPUB", "Unity/Vuforia"],
  },
].flatMap(({ id, description, tags }) => {
  const project = projects.find((item) => item.id === id);
  return project ? [{ project, description, tags }] : [];
});

const tiltClasses = [
  "-rotate-6 -translate-y-2",
  "-rotate-3",
  "rotate-2",
  "rotate-6 -translate-y-3",
];

type ProjectItem = (typeof projects)[number];

const FeaturedCard = ({ project, description, tags }: (typeof featuredCards)[number]) => {
  const titleId = `destacado-${project.id}`;

  return (
    <Link
      to={`/works/${project.id}`}
      aria-labelledby={titleId}
      className="group block min-w-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
    >
      <img
        src={project.cover}
        alt={project.coverAlt ?? project.title}
        className="aspect-[3/2] w-full rounded-2xl object-cover"
      />
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 id={titleId} className="text-xl font-bold leading-tight tracking-tight group-hover:underline sm:text-2xl">
          {project.title}
        </h3>
        <ArrowUpRight aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      </div>
      <p className="mt-2 max-w-[55ch] text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="rounded-full bg-accent/40 px-3 py-1 text-xs font-medium">
            {tag}
          </li>
        ))}
      </ul>
    </Link>
  );
};

const CardRibbon = ({
  items,
  offset = 0,
}: {
  items: ProjectItem[];
  offset?: number;
}) => (
  <div className="mt-16 flex flex-col items-center justify-center gap-10 md:flex-row md:flex-wrap md:items-start">
    {items.map((item, index) => {
      const tilt = tiltClasses[(offset + index) % tiltClasses.length];
      const content = (
        <Card
          className="min-h-80 w-52 overflow-hidden rounded-[1.75rem] border-accent bg-white py-0 text-black shadow-[0_20px_50px_rgba(10,10,10,0.14)]"
        >
          <CardContent className="relative flex flex-1 flex-col justify-between gap-3 p-4">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-[1.1rem] border border-border">
                <img src={item.cover} alt={item.coverAlt ?? item.title} className="h-28 w-full object-cover" />
              </div>

              <div className="space-y-2 text-[0.6rem]">
                {item.year && <p className="text-muted-foreground">{item.year}</p>}
                <p className="text-xs font-semibold leading-snug">{item.title}</p>
              </div>
            </div>

            <p className="text-[0.62rem] leading-relaxed text-muted-foreground">
              {item.shortDescription}
            </p>

            <p className="text-[0.5rem] leading-relaxed text-muted-foreground">
              {item.tags.join(" ·\u00a0")}
            </p>
          </CardContent>
        </Card>
      );

      const wrapperClasses = `relative transition duration-300 hover:rotate-0 hover:-translate-y-4 focus-visible:rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black motion-reduce:transition-none ${tilt}`;
      return (
        <Link key={item.id} to={`/works/${item.id}`} className={wrapperClasses}>
          {content}
        </Link>
      );
    })}
  </div>
);

const CategoryHeading = ({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) => (
  <div className="mx-auto flex max-w-prose flex-col gap-2 text-center">
    <p className="text-xs font-semibold leading-snug text-muted-foreground">
      {label}
    </p>
    <h3 className="text-balance text-[clamp(1.25rem,6vw,1.875rem)] font-black leading-tight tracking-tight">
      {title}
    </h3>
    <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
      {description}
    </p>
  </div>
);

export const Works = () => {
  const digitalProjects = projects.filter((project) => project.category === "digital");
  const editorialProjects = projects.filter((project) => project.category === "editorial");

  return (
    <section id="proyectos" tabIndex={-1} aria-labelledby="proyectos-titulo" className="portfolio-section px-4 py-12 sm:py-14 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <h2 id="proyectos-titulo" className="text-3xl font-black tracking-tight sm:text-4xl">
          Proyectos destacados
        </h2>
        <div className="mt-6 grid gap-x-8 gap-y-10 md:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))]">
          {featuredCards.map((card) => (
            <FeaturedCard key={card.project.id} {...card} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl border-t border-border pt-14">
        <CategoryHeading
          label="Curaduría · UX / UI · interacción"
          title="Proyectos digitales"
          description="Proyectos centrados en diseño visual, interacción y estructura digital."
        />
      </div>

      <CardRibbon items={digitalProjects} />

      <div className="mt-20">
        <CategoryHeading
          label="Impresos · EPUB · zines"
          title="Proyectos editoriales"
          description="Selección de proyectos académicos y personales en formato editorial."
        />
      </div>

      <CardRibbon items={editorialProjects} offset={1} />
    </section>
  );
};
