import { useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/custom/Navbar";
import { Home } from "./pages/home/Home";
import { WorkDetail } from "./pages/home/works/WorkDetail";

const ScrollToLocation = () => {
  const location = useLocation();

  useLayoutEffect(() => {
    const section = location.pathname === "/"
      ? document.getElementById(location.hash.slice(1))
      : null;

    if (!section) {
      window.scrollTo(0, 0);
      return;
    }

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";

    section.focus({ preventScroll: true });
    if (section.id === "inicio") {
      window.scrollTo({ top: 0, behavior });
    } else {
      const headerHeight = document.getElementById("site-header")?.offsetHeight ?? 0;
      window.scrollTo({
        top: window.scrollY + section.getBoundingClientRect().top - headerHeight,
        behavior,
      });
    }
  }, [location]);

  return null;
};

export const AppRouter = () => (
  <BrowserRouter>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Navigate to="/#sobre-mi" replace />} />
        <Route path="/contact" element={<Navigate to="/#contacto" replace />} />
        <Route path="/works" element={<Navigate to="/#proyectos" replace />} />
        <Route path="/works/:id" element={<WorkDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
    <ScrollToLocation />
  </BrowserRouter>
);
