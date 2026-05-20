import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Pages
import { Home } from "./pages/home/Home";
import { About } from "./pages/about/About";
import { Contact } from "./pages/contact/Contact";
import {Works} from "./pages/home/works/Works";
import {WorkDetail} from "./pages/home/works/WorkDetail";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* About */}
        <Route path="/about" element={<About />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Works List */}
        <Route path="/works" element={<Works />} />

        {/* Work Detail */}
        <Route path="/works/:id" element={<WorkDetail />} />

        {/* Default Redirect */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
};
