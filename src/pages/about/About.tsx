
import { Navbar } from "@/components/custom/Navbar";
import portrait from "/imagenes/Profile.jpg";

const education = [
  { year: "2022-2026", title: "Universidad Politecnica de valencia", description: "Bellas Artes " },
  { year: "2024-2025", title: "Hanyang University Korea", description: "Diseño de marca · diseño editorial" },
  { year: "2020-2022", title: "Bachillerato laude", description: "Diseño gráfico · arte" },
];

const experiences = [
  {title: "idiomas", description: "Inglés · español" },
  {title: "inspiración", description: "Me interesa cómo las emociones y la narrativa pueden transformarse en experiencias visuales dentro de interfaces y publicaciones." },
  {title: "enfoque actual", description: "Diseño editorial experimental, interfaces interactivas y exploración visual en proyectos híbridos (digital + físico)." },
];

const software = [
  { name: "Figma", level: "Uso habitual" },
  { name: "InDesign", level: "Uso habitual" },
  { name: "Illustrator", level: "Base sólida" },
  { name: "Unity", level: "En aprendizaje" },
  { name: "VS Code", level: "Base sólida" },
  { name: "Photoshop", level: "Base sólida" },
];

const softSkills = [
  "Tipografía",
  "Dirección creativa",
  "Maquetación",
  "Narrativa visual",
  "UI Design",
  "Diseño de interacción",
  "Sistemas de diseño",
  "Prototipado en Figma",
];

export const About = () => {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar />
      <main className="relative mx-auto w-full px-4 py-16 space-y-12 md:px-10 lg:px-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-[#ff5fa2] bg-black">
              <img src={portrait} alt="Retrato de Emma" className="h-80 w-full object-cover grayscale" />
              <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-2 linear-to-t from-black via-black/70 to-transparent p-6">
                <h1 className="text-[clamp(1.55rem,9vw,3.2rem)] font-black uppercase tracking-[0.12em] text-[#ff5fa2] sm:tracking-[0.14em]">
                  EMMA CISNEROS
                </h1>
                <p className="text-[0.55rem] uppercase tracking-[0.22em] text-white/70 sm:text-[0.65rem] sm:tracking-[0.22em]">
                  Diseñadora web · Editorial · Marca
                </p>
                <div className="flex flex-wrap gap-2 text-[0.55rem] uppercase tracking-[0.18em] text-white/75 sm:tracking-[0.18em]">
                </div>
              </div>
            </div>
            <div className="rounded-[2.5rem] border-2 border-[#ff5fa2] bg-black p-6">
              <h2 className="text-xs uppercase tracking-[0.22em] text-white/70 sm:tracking-[0.2em]">Sobre mí</h2>
              <p className="mt-4 text-sm tracking-[0.05em] leading-relaxed text-white/80 md:text-[0.95rem]">
                Soy Emma Cisneros, diseñadora enfocada en diseño editorial, web interactiva y arte digital. Me interesa crear experiencias visuales que combinen estética, narrativa y tecnología.
              </p>
              <p className="mt-4 text-sm tracking-[0.05em] leading-relaxed text-white/80 md:text-[0.95rem]">
                Trabajo en la creación de interfaces limpias, publicaciones conceptuales y pequeños sistemas interactivos, buscando siempre una identidad visual coherente y bien estructurada.
              </p>
            </div>
          </div>

          <div className="rounded-[2.5rem] border-2 border-[#ff5fa2] bg-black p-6 space-y-6">
            <section>
              <h3 className="text-[0.7rem] uppercase tracking-[0.22em] text-white/70 sm:tracking-[0.22em]">Formación</h3>
              <div className="mt-4 space-y-4">
                {education.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/15 p-4">
                    <span className="text-[0.6rem] uppercase tracking-[0.22em] text-white/50 sm:tracking-[0.22em]">{item.year}</span>
                    <p className="mt-2 text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-white sm:text-[0.9rem] sm:tracking-[0.16em]">{item.title}</p>
                    <p className="text-xs tracking-[0.05em] leading-relaxed text-white/70">{item.description}</p>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h3 className="text-[0.7rem] uppercase tracking-[0.22em] text-white/70 sm:tracking-[0.22em]">Habilidades personales</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#ff5fa2]/50 px-4 py-2 text-[0.6rem] uppercase tracking-[0.14em] text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section className="rounded-[2.5rem] border-2 border-[#ff5fa2] bg-black p-6">
          <h3 className="text-[0.7rem] uppercase tracking-[0.22em] text-white/70 sm:tracking-[0.22em]">Habilidades e intereses</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {experiences.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/15 p-4">
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white sm:text-[0.85rem] sm:tracking-[0.16em]">{item.title}</p>
                <p className="mt-2 text-[0.82rem] tracking-[0.05em] leading-relaxed text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2.5rem] border-2 border-[#ff5fa2] bg-black p-6">
          <h3 className="text-[0.7rem] uppercase tracking-[0.22em] text-white/70 sm:tracking-[0.22em]">Herramientas de diseño</h3>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">
            {software.map((tool) => (
              <div key={tool.name} className="rounded-2xl border border-white/15 p-4">
                <p className="text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-white sm:text-[0.8rem] sm:tracking-[0.14em]">{tool.name}</p>
                <p className="mt-3 text-[0.72rem] tracking-[0.05em] text-white/65">{tool.level}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm tracking-[0.05em] leading-relaxed text-white/70 md:max-w-3xl">
            Disponible para proyectos y colaboraciones en diseño editorial e interfaces digitales.
          </p>
        </section>
      </main>
    </div>
  );
};
