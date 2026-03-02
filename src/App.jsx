import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

import Home from "./screens/Home";
import Products from "./screens/Products";
import Contact from "./screens/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

// browser --> permite navegar sin recargar la pagina
// routes --> permite definir las rutas de la aplicacion
// route --> permite definir una ruta y el componente que se renderiza en esa ruta
// manlayout --> es un componente que se renderiza en todas las rutas, contiene el header y el footer