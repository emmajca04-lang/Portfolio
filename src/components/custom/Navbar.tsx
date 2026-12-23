import { Link, useLocation } from "react-router-dom";

const sections = [
  { id: "inicio", label: "Inicio" },
  { id: "proyectos", label: "Proyectos" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

export const Navbar = () => {
  const { pathname, hash } = useLocation();
  const currentSection = pathname === "/" ? hash || "#inicio" : undefined;
  const navLinkClass =
    "accent-control inline-flex min-h-11 items-center rounded-full border px-2.5 text-[0.625rem] uppercase tracking-[0.12em] aria-[current=location]:border-accent aria-[current=location]:bg-accent sm:px-4 sm:tracking-[0.18em]";

  return (
    <header id="site-header" className="sticky top-0 z-40 w-full border-b border-black/10 bg-white text-black">
      <div className="flex w-full flex-col gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-[0.58rem] uppercase tracking-[0.2em] sm:text-[0.65rem] sm:tracking-[0.2em]">
          <span className="rounded-full bg-linear-[135deg,var(--accent)_60%,transparent_60%] p-0.5">
            <span className="flex items-center rounded-full bg-white px-3 py-1 text-[0.55rem] font-semibold">
              EC
            </span>
          </span>
          <span>Diseño Web · UI/UX · Editorial</span>
        </div>

        <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
          {sections.map(({ id, label }) => (
            <Link
              key={id}
              to={`/#${id}`}
              className={navLinkClass}
              aria-current={currentSection === `#${id}` ? "location" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
