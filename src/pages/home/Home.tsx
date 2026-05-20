import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Navbar } from "@/components/custom/Navbar";

type CarouselSlide = {
  id: number;
  label: string;
  title: string;
  description: string;
  availability: string;
  image: string;
};

const carouselSlides: CarouselSlide[] = [
  {
    id: 1,
    label: "Revistas",
    title: "Tyler, The Creator",
    description: "",
    availability: "Disponible para prácticas en 2025",
    image: "/imagenes/tyler/TylerMockup1.jpg",
  },
  {
    id: 2,
    label: "Zines interactivos",
    title: "El lenguaje de las flores",
    description: "Del papel al prototipo con microinteracciones.",
    availability: "Disponible para colaboraciones",
    image: "/imagenes/flowers/FlowerMockup0.png",
  },
  {
    id: 3,
    label: "Webs y apps",
    title: "Vehículos de Batman",
    description: "Exploración de jerarquía visual, estructura modular y navegación clara.",
    availability: "Proyecto de exploración visual",
    image: "/imagenes/batman/BatmanMockup.jpg",
  },
];

export const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = carouselSlides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(timer);
  }, [totalSlides]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar />
      <main className="relative min-h-[calc(100vh-88px)] overflow-hidden bg-black px-4 py-6 md:px-10 lg:px-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,95,162,0.2),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />

        <section className="relative grid min-h-[calc(100vh-136px)] items-stretch gap-8 lg:grid-cols-[0.75fr,1.25fr] xl:grid-cols-[0.7fr,1.3fr]">
          <div className="flex flex-col justify-between gap-8 py-4 lg:py-10">
            <div className="flex flex-col gap-5">
              <h1 className="max-w-3xl text-[clamp(1.9rem,10vw,5.8rem)] font-black uppercase leading-[1.02] tracking-[0.06em] sm:tracking-[0.12em]">
                <span className="text-[#ff5fa2]">EMMA CISNEROS</span>
                <br />
                Diseño web, UX y editorial
              </h1>
              <p className="max-w-lg text-[0.82rem] tracking-[0.04em] leading-6 text-white/80 md:text-[0.98rem] md:tracking-[0.08em] md:leading-7">
                Combino diseño editorial, narrativa visual y UI para construir experiencias digitales claras, sensibles y visualmente sólidas.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="max-w-lg border-t border-white/15 pt-6 text-[0.78rem] tracking-[0.04em] leading-6 text-white/70 md:text-[0.92rem] md:tracking-[0.06em] md:leading-7">
                <p>
                  Publicaciones conceptuales, direcciones visuales y prototipos listos para desarrollo. Trabajo entre lo editorial y lo interactivo.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 sm:gap-4">
                <NavLink
                  to="/works"
                  className="inline-flex rounded-full border border-white/60 px-4 py-2.5 text-[0.55rem] uppercase tracking-[0.16em] text-white transition hover:border-[#ff5fa2] hover:text-[#ff5fa2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5fa2] sm:px-5 sm:py-3 sm:text-[0.6rem] sm:tracking-[0.14em]"
                >
                  Ver proyectos
                </NavLink>
                <NavLink
                  to="/contact"
                  className="inline-flex rounded-full border border-white/20 px-4 py-2.5 text-[0.55rem] uppercase tracking-[0.16em] text-white/75 transition hover:border-white/60 hover:text-white sm:px-5 sm:py-3 sm:text-[0.6rem] sm:tracking-[0.14em]"
                >
                  Contactar
                </NavLink>
              </div>
            </div>
          </div>

          <div className="relative flex min-h-[420px] flex-col justify-end rounded-[2rem] border border-white/10 bg-white/5 p-4 backdrop-blur-sm md:min-h-[560px] lg:h-full lg:min-h-0 lg:p-5">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-[1.5rem]">
              {carouselSlides.map((slide, index) => (
                <article
                  key={slide.id}
                  className={`absolute inset-0 flex flex-col transition-all duration-700 ${
                    index === currentSlide ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-8"
                  }`}
                  aria-hidden={index !== currentSlide}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black via-black/25 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end gap-3 p-6 md:p-8">
                    <p className="text-[0.6rem] uppercase tracking-[0.22em] text-white/70">
                      {slide.label}
                    </p>
                    <h3 className="max-w-[12ch] text-[clamp(1.45rem,8vw,3rem)] font-bold uppercase leading-[1.05] tracking-[0.08em] sm:tracking-[0.14em]">
                      {slide.title}
                    </h3>
                    {slide.description ? (
                      <p className="max-w-lg text-xs tracking-[0.08em] leading-6 text-white/80 md:text-[0.9rem]">
                        {slide.description}
                      </p>
                    ) : null}
                    <p className="text-[0.6rem] uppercase tracking-[0.16em] text-white/65">
                      {slide.availability}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 px-2 text-[0.55rem] uppercase tracking-[0.22em]">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-full border border-white/40 px-4 py-2 text-white transition hover:border-[#ff5fa2] hover:text-[#ff5fa2]"
                aria-label="Anterior"
              >
                ←
              </button>
              <div className="flex items-center gap-2">
                {carouselSlides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2.5 w-8 rounded-full transition ${
                      index === currentSlide ? "bg-white" : "bg-white/25 hover:bg-white/50"
                    }`}
                    aria-label={`Ir a la diapositiva ${index + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full border border-white/40 px-4 py-2 text-white transition hover:border-[#ff5fa2] hover:text-[#ff5fa2]"
                aria-label="Siguiente"
              >
                →
              </button>
            </div>
          </div>
        </section>

        <div className="relative mt-8 flex flex-col justify-between gap-2 text-[0.55rem] uppercase tracking-[0.14em] opacity-90 text-white/70 sm:flex-row md:text-xs md:tracking-[0.14em]">
          <span>MINIMALISTA Y FÁCIL DE RECORRER</span>
          <span>FIGMA · VITE · REACT</span>
        </div>
      </main>
    </div>
  );
};
