import { ArrowUpRight, Mail } from "lucide-react";

const email = "emmajca04@gmail.com";

export const Contact = () => (
  <section id="contacto" tabIndex={-1} aria-labelledby="contacto-titulo" className="portfolio-section bg-accent/20 px-4 py-14 sm:py-20 md:px-10 lg:px-20">
    <div className="mx-auto max-w-7xl">
      <h2 id="contacto-titulo" className="text-[clamp(2.25rem,6vw,4.5rem)] leading-tight font-black tracking-tight">
        ¿Hablamos?
      </h2>
      <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
        Busco prácticas curriculares de UX/UI y desarrollo front-end donde aprender y aportar desde el diseño visual
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a href={`mailto:${email}`} className="accent-control inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border bg-accent px-4 py-2 text-sm font-semibold">
          <Mail aria-hidden="true" className="size-4 shrink-0" />
          <span className="wrap-anywhere">{email}</span>
        </a>
        <a href="https://github.com/emmajca04-lang/Portfolio" className="accent-control inline-flex min-h-11 items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold">
          GitHub · Portfolio
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </a>
      </div>
    </div>
  </section>
);
