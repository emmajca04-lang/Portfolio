import { Link } from "react-router-dom";
import { About } from "../about/About";
import { Contact } from "../contact/Contact";
import { Works } from "./works/Works";

const Intro = () => (
  <section id="inicio" tabIndex={-1} aria-labelledby="inicio-titulo" className="px-4 py-14 focus:outline-none sm:py-16 md:px-10 lg:px-20 lg:py-22">
    <div className="mx-auto max-w-7xl">
      <p className="border-l-4 border-accent pl-3 text-base font-semibold sm:text-lg">
        Emma Cisneros
      </p>
      <h1 id="inicio-titulo" className="portfolio-title mt-5 max-w-[24ch]">
        Diseño experiencias digitales y proyectos editoriales
      </h1>
      <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
        Actualmente curso el Máster en UX/UI y Desarrollo Front-end en ESAT y busco prácticas curriculares
      </p>
      <Link
        to="/#proyectos"
        className="accent-control mt-7 inline-flex min-h-11 items-center rounded-full border bg-accent px-5 text-sm font-semibold hover:border-black/65"
      >
        Ver proyectos
      </Link>
    </div>
  </section>
);

export const Home = () => (
  <>
    <Intro />
    <Works />
    <About />
    <Contact />
  </>
);
