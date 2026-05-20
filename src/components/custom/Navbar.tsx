import { NavLink } from "react-router-dom";

export const Navbar = () => {
  const navLinkClass =
    "rounded-full border border-black/20 px-3 py-2 text-[0.5rem] uppercase tracking-[0.18em] transition hover:border-[#ff5fa2] hover:text-[#ff5fa2] sm:px-4 sm:text-[0.55rem] sm:tracking-[0.18em]";

  return (
    <header className="w-full border-b border-black/10 bg-white text-black">
      <div className="flex w-full flex-col gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-[0.58rem] uppercase tracking-[0.2em] sm:text-[0.65rem] sm:tracking-[0.2em]">
          <span className="rounded-full bg-[linear-gradient(135deg,#ff5fa2,#ff5fa2_60%,transparent_60%)] p-0.5">
            <span className="flex items-center rounded-full bg-white px-3 py-1 text-[0.55rem] font-semibold">
              EC
            </span>
          </span>
          <span>Diseño Web · UI/UX · Editorial</span>
        </div>

        <nav className="flex flex-wrap items-center gap-3 text-xs">
          <NavLink to="/" className={navLinkClass}>
            Inicio
          </NavLink>
          <NavLink to="/works" className={navLinkClass}>
            Proyectos
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            Sobre mí
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contacto
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
