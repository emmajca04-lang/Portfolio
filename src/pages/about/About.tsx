import { BookOpen, CodeXml, LayoutTemplate } from "lucide-react";
import portrait from "/imagenes/Profile.jpg";

const education = [
  { title: "Máster en UX/UI y Desarrollo Front-end", place: "ESAT", dates: "2026–2027, en curso" },
  { title: "Grado en Bellas Artes", place: "UPV", dates: "2022–2026" },
  { title: "Intercambio en Interactive Media Design", place: "Hanyang University ERICA, Corea del Sur", dates: "2024–2025" },
];

const toolGroups = [
  {
    title: "Diseño",
    tools: [
      { name: "Figma", logo: "/iconos/devicon/figma.svg" },
      { name: "Adobe InDesign", logo: "/iconos/indesign.svg" },
      { name: "Adobe Illustrator", logo: "/iconos/illustrator.svg" },
      { name: "Adobe Photoshop", logo: "/iconos/photoshop.svg" },
    ],
  },
  {
    title: "Desarrollo",
    tools: [
      { name: "HTML", logo: "/iconos/devicon/html5.svg" },
      { name: "CSS", logo: "/iconos/devicon/css3.svg" },
      { name: "JavaScript", logo: "/iconos/devicon/javascript.svg" },
      { name: "p5.js", logo: "/iconos/p5js.svg" },
      { name: "Visual Studio Code", logo: "/iconos/vscode.svg", href: "https://code.visualstudio.com/" },
      { name: "Unity", logo: "/iconos/devicon/unity.svg" },
    ],
  },
];

const skills = [
  { name: "Diseño editorial", icon: BookOpen },
  { name: "Diseño de interfaces", icon: LayoutTemplate },
  { name: "Desarrollo front-end", icon: CodeXml },
];

export const About = () => (
  <section id="sobre-mi" tabIndex={-1} aria-labelledby="sobre-mi-titulo" className="portfolio-section px-4 py-14 sm:py-18 md:px-10 lg:px-20">
    <div className="mx-auto max-w-7xl">
      <h2 id="sobre-mi-titulo" className="text-3xl font-black tracking-tight sm:text-4xl">
        Sobre mí
      </h2>
      <div className="mt-6 grid items-start gap-8 md:gap-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div>
          <div className="max-w-[62ch] space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Soy Emma, graduada en Bellas Artes por la Universitat Politècnica de València y estudiante del Máster en UX/UI y Desarrollo Front-end en ESAT. Me interesa combinar el diseño visual con la interacción, tanto en proyectos web como editoriales.
            </p>
            <p>
              Durante mi intercambio en Hanyang University ERICA, en Corea del Sur, estudié Interactive Media Design. Ahora busco prácticas curriculares donde seguir desarrollando mis habilidades de diseño y programación y aportar mi sensibilidad visual a proyectos de equipo.
            </p>
          </div>

          <h3 className="mt-8 text-xl font-bold tracking-tight">Formación</h3>
          <ul className="mt-3 divide-y divide-border">
            {education.map(({ title, place, dates }) => (
              <li key={title} className="py-2.5">
                <p className="font-semibold">{title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{place} · {dates}</p>
              </li>
            ))}
          </ul>
        </div>

        <img
          src={portrait}
          alt="Retrato de Emma"
          loading="lazy"
          width="1200"
          height="1194"
          className="h-auto w-full max-w-md grayscale lg:max-w-none"
        />
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <h3 className="text-2xl font-bold tracking-tight">Herramientas y habilidades</h3>
        <div className="mt-5 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {toolGroups.map(({ title, tools }) => (
            <div key={title}>
              <h4 className="font-semibold">{title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {tools.map(({ name, logo, href }) => {
                  const icon = logo && <img src={logo} alt="" width="18" height="18" className="size-[18px] object-contain" />;

                  return (
                    <li key={name} className="flex min-h-7 items-center gap-2.5">
                      <span className="grid size-7 shrink-0 place-items-center">
                        {href ? (
                          <a
                            href={href}
                            aria-label={`Sitio oficial de ${name}`}
                            className="grid size-full place-items-center rounded-sm focus-visible:outline-2 focus-visible:outline-black"
                          >
                            {icon}
                          </a>
                        ) : icon}
                      </span>
                      {name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="font-semibold">Habilidades</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {skills.map(({ name, icon: Icon }) => (
                <li key={name} className="flex min-h-6 items-center gap-2.5">
                  <Icon aria-hidden="true" className="size-[18px] shrink-0" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);
