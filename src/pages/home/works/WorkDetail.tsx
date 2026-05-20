import { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import { Navbar } from "@/components/custom/Navbar";
import { projects } from "@/data/projects";
import { ArrowLeft } from "lucide-react";

export const WorkDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const [panelIndex, setPanelIndex] = useState(0);

  const panels =
    project?.caseStudyPanels && project.caseStudyPanels.length > 0
      ? project.caseStudyPanels
      : project
        ? [
            {
              id: 1,
              title: project.title,
              description: project.description,
              image: project.cover,
              tag: project.category,
            },
          ]
        : [];

  useEffect(() => {
    if (panels.length <= 1) {
      setPanelIndex(0);
      return;
    }

    const timer = setInterval(() => {
      setPanelIndex((prev) => (prev + 1) % panels.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [panels.length]);

  useEffect(() => {
    setPanelIndex(0);
  }, [project?.id]);

  const handlePrev = () => {
    setPanelIndex((prev) => (prev - 1 + panels.length) % panels.length);
  };

  const handleNext = () => {
    setPanelIndex((prev) => (prev + 1) % panels.length);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-[rgb(21,25,52)] text-white">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 pt-16">
          <p>Proyecto no encontrado.</p>
        </main>
      </div>
    );
  }

  const mockupImage = project.mockupImage ?? project.cover;

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar />
      <main className="relative min-h-screen px-4 py-10 md:px-10 lg:px-20 flex flex-col gap-10 text-white">
        <div className="flex flex-col justify-between gap-2 text-[0.55rem] uppercase tracking-[0.14em] text-white/70 sm:flex-row md:text-xs md:tracking-[0.18em]">
          <span>{project.title} — Caso de estudio</span>
          <span>{project.tags.join(" · ")}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-[0.55rem] uppercase tracking-[0.18em] text-white/80 md:text-xs md:tracking-[0.2em]">
          <NavLink
            to="/works"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-3 py-2 text-[0.52rem] tracking-[0.18em] uppercase transition hover:border-[#ff5fa2] hover:text-[#ff5fa2] sm:px-4 sm:text-[0.55rem] sm:tracking-[0.2em]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </NavLink>
          <span>{project.year} · Proyecto académico</span>
        </div>

        <header className="space-y-4 w-full">
          <h1 className="w-full text-[clamp(1.45rem,9vw,4.8rem)] font-black uppercase leading-[1.05] tracking-[0.07em] text-[#ff5fa2] sm:tracking-[0.16em]">
            {project.title}
          </h1>
          <p className="max-w-4xl text-[0.82rem] tracking-[0.04em] leading-relaxed text-white/75 md:text-base md:tracking-[0.08em]">
            {project.description}
          </p>
        </header>

        <section className="grid gap-10 lg:grid-cols-2">
          <div className="relative flex flex-col rounded-[2.5rem] border-2 border-[#ff5fa2] bg-black text-white p-6 shadow-[0_30px_120px_rgba(13,17,59,0.45)]">
            <div className="flex items-center justify-between text-[0.52rem] uppercase tracking-[0.18em] text-white/70 sm:text-[0.55rem] sm:tracking-[0.22em]">
              <span>{project.title}</span>
            </div>

            <div className="relative mt-5 flex flex-1 items-center justify-center rounded-[2rem] bg-black/60 p-4">
              <img
                src={mockupImage}
                alt={`Maqueta de ${project.title}`}
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>

            <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-5 text-[0.78rem] tracking-[0.04em] leading-relaxed text-white/75 sm:text-[0.85rem] sm:tracking-[0.06em]">
              {project.shortDescription}
            </div>
          </div>

          <div className="relative flex flex-col rounded-[2.5rem] border-2 border-[#ff5fa2] bg-black text-white p-6 shadow-[0_30px_120px_rgba(13,17,59,0.45)]">
            <div className="flex w-full items-center justify-start text-left text-[0.52rem] uppercase tracking-[0.16em] text-white/70 sm:text-[0.55rem] sm:tracking-[0.16em]">
              <span>Desliza para explorar</span>
            </div>

            <div className="relative mt-5 h-[360px] sm:h-[400px] overflow-hidden rounded-4xl border border-white/10">
              {panels.map((panel, index) => (
                <article
                  key={panel.id}
                  className={`absolute inset-0 flex flex-col transition-all duration-700 ${
                    index === panelIndex ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-6"
                  }`}
                  aria-hidden={index !== panelIndex}
                >
                  <img src={panel.image} alt={panel.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end gap-3 p-6">
                    <h3 className="text-[clamp(1.35rem,8vw,2.4rem)] font-bold uppercase tracking-[0.08em] sm:tracking-[0.16em]">
                      {panel.title}
                    </h3>
                    <p className="max-w-md text-[0.8rem] tracking-[0.04em] leading-relaxed text-white/80 sm:text-sm sm:tracking-[0.08em]">
                      {panel.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between text-[0.5rem] uppercase tracking-[0.14em] sm:tracking-[0.14em]">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-full border border-white/40 px-4 py-2 transition hover:border-[#ff5fa2] hover:text-[#ff5fa2]"
              >
                Anterior
              </button>
              <div className="flex gap-2">
                {panels.map((panel, index) => (
                  <button
                    key={panel.id}
                    type="button"
                    onClick={() => setPanelIndex(index)}
                    className={`h-2 w-10 rounded-full transition ${
                      index === panelIndex ? "bg-white" : "bg-white/30 hover:bg-white/60"
                    }`}
                    aria-label={`Ir a ${panel.title}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full border border-white/40 px-4 py-2 transition hover:border-[#ff5fa2] hover:text-[#ff5fa2]"
              >
                Siguiente
              </button>
            </div>
          </div>
        </section>

        <section className="grid gap-5 rounded-4xl border border-white/25 bg-white/5 p-6 text-white/80 md:grid-cols-2 xl:grid-cols-4">
          {project.details.map((detail) => (
            <div key={detail.label} className="rounded-2xl border border-white/10 p-4">
              <p className="text-[0.55rem] uppercase tracking-[0.16em] text-white/60 sm:tracking-[0.14em]">
                {detail.label}
              </p>
              <ul className="mt-3 space-y-2 text-[0.76rem] tracking-[0.04em] leading-relaxed sm:text-[0.8rem] sm:tracking-[0.08em]">
                {detail.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className="flex flex-col justify-between gap-2 text-[0.55rem] uppercase tracking-[0.14em] opacity-80 text-white/70 sm:flex-row md:text-xs md:tracking-[0.2em]">
          <span>Minimalista y fácil de recorrer</span>
          <span>Figma · Webflow · React</span>
        </div>
      </main>
    </div>
  );
};
