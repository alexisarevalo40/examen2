
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/footer";

import Home from "./pages/home";
import Servicios from "./pages/servicios";
import Ubicacion from "./pages/ubicacion";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/ubicacion" element={<Ubicacion />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
