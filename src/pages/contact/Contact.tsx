import { NavLink } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/custom/Navbar";

const contactDetails = [
  {
    icon: Mail,
    label: "Correo",
    value: "emmajca04@gmail.com",
    href: "mailto:emmajca04@gmail.com",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+34 656 693 348",
    href: "tel:+34656693348",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Valencia · Alicante",
  },
];

export const Contact = () => {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar />
      <main className="relative flex min-h-screen flex-col gap-12 px-4 py-12 md:px-10 lg:px-16">
        <div className="flex flex-wrap items-center gap-4 text-[0.55rem] uppercase tracking-[0.2em] w-full md:gap-6 md:text-xs md:tracking-[0.18em]">
          <span className="text-white/70">Contacto · Colaboraciones</span>
          <span className="ml-auto text-right text-white/70">Disponibilidad 2026 · Valencia</span>
        </div>

        <section className="grid gap-10 md:grid-cols-[1.1fr,0.9fr]">
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-[0.55rem] uppercase tracking-[0.16em] text-white/60 sm:text-[0.6rem] sm:tracking-[0.22em]">
                UX · EDITORIAL · INTERACCIÓN
              </p>
              <h1 className="text-[clamp(1.85rem,10vw,6rem)] font-black uppercase leading-[1.05] tracking-[0.07em] sm:tracking-[0.15em]">
                GRACIAS POR CONSIDERAR <span className="text-[#ff5fa2]">MI TRABAJO</span>
              </h1>
              <p className="max-w-2xl text-[0.82rem] tracking-[0.04em] leading-relaxed text-white/80 md:text-base md:tracking-[0.08em]">
                Estoy abierta a oportunidades de prácticas donde pueda aprender, aportar criterio visual y seguir desarrollando proyectos digitales y editoriales con atención al detalle.
              </p>

              <div className="flex flex-wrap gap-3 text-[0.52rem] uppercase tracking-[0.16em] sm:gap-4 sm:text-[0.55rem] sm:tracking-[0.16em]">
                <NavLink
                  to="/works"
                  className="rounded-full border border-white px-4 py-2.5 transition hover:border-[#ff5fa2] hover:text-[#ff5fa2] sm:px-6 sm:py-3"
                >
                  Ver proyectos
                </NavLink>
                <a
                  href="mailto:emmajca04@gmail.com"
                  className="rounded-full border border-white px-4 py-2.5 transition hover:border-[#ff5fa2] hover:text-[#ff5fa2] sm:px-6 sm:py-3"
                >
                  Correo directo
                </a>
              </div>
            </div>

            <div className="grid gap-4 text-[0.62rem] uppercase tracking-[0.18em] sm:text-[0.7rem] sm:tracking-[0.18em]">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className={`flex items-center justify-between rounded-2xl border border-white/30 px-5 py-4 transition ${
                    href ? "hover:border-[#ff5fa2] hover:text-[#ff5fa2]" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="rounded-full bg-white/10 p-2">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="flex flex-col gap-1 text-white">
                      <span className="text-[0.5rem] uppercase tracking-[0.16em] text-white/60 sm:tracking-[0.22em]">{label}</span>
                      <span className="break-all text-[0.68rem] tracking-[0.12em] sm:text-[0.8rem] sm:tracking-[0.18em]">{value}</span>
                    </div>
                  </div>
                  {href && <ArrowUpRight className="h-4 w-4" />}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2 text-white">
          <div className="space-y-4">
            <p className="text-[0.55rem] uppercase tracking-[0.2em] text-white/60 sm:tracking-[0.16em]">MAPA MENTAL</p>
            <ul className="space-y-3 text-[0.8rem] tracking-[0.04em] leading-relaxed text-white/80 sm:text-[0.88rem] sm:tracking-[0.06em]">
              <li>• Exploro emociones y narrativa visual aplicada a interfaces</li>
              <li>• Desarrollo sistemas visuales y moodboards con identidad clara</li>
              <li>• Diseño interfaces centradas en estructura y experiencia</li>
              <li>• Ajusto detalles para lograr claridad, coherencia y ritmo visual</li>
            </ul>
          </div>
          <div className="space-y-4 border-t border-white/10 pt-6 md:border-t-0 md:border-l md:pl-6">
            <p className="text-[0.55rem] uppercase tracking-[0.2em] text-white/60 sm:tracking-[0.16em]">Disponibilidad</p>
            <p className="text-[0.86rem] tracking-[0.04em] leading-relaxed text-white/85 sm:text-[0.95rem] sm:tracking-[0.06em]">
              Interesada en colaborar en proyectos de diseño digital, editorial e interfaces interactivas.
            </p>
            <p className="text-[0.78rem] tracking-[0.04em] leading-relaxed text-white/60 sm:text-[0.82rem] sm:tracking-[0.06em]">
              Trabajo con enfoque en claridad visual, estructura y narrativa.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};
