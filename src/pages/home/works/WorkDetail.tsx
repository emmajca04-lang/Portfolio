import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects, type CaseStudyPanel, type CaseStudySection } from "@/data/projects";

const projectButtonClass =
  "accent-control inline-flex min-h-11 items-center gap-2 rounded-full border bg-accent px-4 py-2 text-sm font-semibold";

const backLinkClass =
  "accent-control inline-flex min-h-11 items-center gap-2 self-start rounded-full border px-4 py-2 text-sm font-semibold";

const categoryNames = {
  digital: "Proyecto digital",
  editorial: "Proyecto editorial",
};

const PanelCaption = ({ panel }: { panel: CaseStudyPanel }) => (
  <figcaption className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
    <strong className="font-semibold text-foreground">{panel.title}</strong>
    <p className="mt-1">{panel.description}</p>
  </figcaption>
);

const ProjectFigures = ({ panels }: { panels: CaseStudyPanel[] }) => (
  <div className={panels.length > 1 ? "grid items-start gap-8 md:grid-cols-2" : undefined}>
    {panels.map((panel) => (
      <figure key={panel.id}>
        <img src={panel.image} alt={panel.imageAlt ?? panel.title} loading="lazy" className="h-auto w-full" />
        <PanelCaption panel={panel} />
      </figure>
    ))}
  </div>
);

const EditorialSection = ({
  section,
  panels,
}: {
  section: CaseStudySection;
  panels: CaseStudyPanel[];
}) => {
  const sectionPanels = (section.panels ?? [])
    .map((id) => panels.find((panel) => panel.id === id))
    .filter((panel) => panel !== undefined);
  const split = section.layout === "split" && sectionPanels.length > 0;

  return (
    <section
      className={split
        ? "grid items-center gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-10"
        : "space-y-5"}
    >
      <div className={split ? "md:order-last" : undefined}>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{section.title}</h2>
        {section.description && (
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
            {section.description}
          </p>
        )}
      </div>
      {sectionPanels.length > 0 && <ProjectFigures panels={sectionPanels} />}
    </section>
  );
};

export const WorkDetail = () => {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return <p className="mx-auto max-w-3xl px-4 pt-16">Proyecto no encontrado.</p>;
  }

  const panels = project.caseStudyPanels ?? [];
  const hero = panels.find((panel) => panel.id === project.heroPanel);
  const tools = project.tools ?? project.details.find(({ label }) => label === "Herramientas")?.items ?? [];
  const details = project.details.filter(({ label }) => label !== "Herramientas");
  const { projectUrl, epubUrl } = project;

  return (
    <article className="mx-auto max-w-[90rem] px-4 py-10 md:px-10 lg:px-20">
      <Link to="/#proyectos" className={backLinkClass}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        Proyectos
      </Link>

      <header className="mb-9 mt-8 sm:mb-12 sm:mt-12">
        <p className="font-semibold leading-relaxed text-muted-foreground">
          {project.type ?? categoryNames[project.category]}
          {project.year && <> · <time dateTime={project.year}>{project.year}</time></>}
        </p>
        <h1 className="portfolio-title mt-3 max-w-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:text-xl">
          {project.shortDescription}
        </p>
        {tools.length > 0 && (
          <dl className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
            <dt className="font-semibold">Herramientas</dt>
            <dd className="text-muted-foreground">{tools.join(" · ")}</dd>
          </dl>
        )}
        {(projectUrl || epubUrl) && (
          <div className="mt-6 flex flex-wrap items-start gap-3">
            {projectUrl && (
              <a href={projectUrl} className={projectButtonClass}>
                Explorar el proyecto
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
            {epubUrl && (
              <div>
                <a href={epubUrl} download className={projectButtonClass}>
                  Descargar EPUB
                  <Download aria-hidden="true" className="size-4" />
                </a>
                <p className="mt-2 text-sm text-muted-foreground">
                  Para leerlo, abre el archivo en un lector compatible con EPUB.
                </p>
              </div>
            )}
          </div>
        )}
      </header>

      <figure>
        <img
          src={hero?.image ?? project.mockupImage ?? project.cover}
          alt={hero?.imageAlt ?? hero?.title ?? (project.mockupImage ? undefined : project.coverAlt) ?? `Maqueta de ${project.title}`}
          className="h-auto w-full bg-accent/10"
        />
        {hero && <PanelCaption panel={hero} />}
      </figure>

      <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
        {project.caseStudySections?.length ? (
          project.caseStudySections.map((section) => (
            <EditorialSection key={section.title} section={section} panels={panels} />
          ))
        ) : (
          <>
            <section>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Sobre el proyecto</h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-muted-foreground">{project.description}</p>
            </section>
            {panels.length > 0 && (
              <section>
                <h2 className="mb-5 text-2xl font-bold tracking-tight sm:text-3xl">Galería del proyecto</h2>
                <ProjectFigures panels={panels} />
              </section>
            )}
            {details.length > 0 && (
              <dl className="grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
                {details.map(({ label, items }) => (
                  <div key={label}>
                    <dt className="font-semibold">{label}</dt>
                    <dd className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {items.map((item) => <p key={item}>{item}</p>)}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </>
        )}
      </div>

      <footer className="mt-12 border-t border-border pt-6 sm:mt-16">
        <Link to="/#proyectos" className={backLinkClass}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          Volver a proyectos
        </Link>
      </footer>
    </article>
  );
};
