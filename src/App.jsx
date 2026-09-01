import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import MobileSidebar from "./components/MobileSidebar/MobileSidebar";

function PlaceholderPage({ title }) {
  return (
    <main className="container">
      <h1>{title}</h1>
    </main>
  );
}

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <BrowserRouter>
      <Navbar onMenuOpen={openMobileMenu} />

      <MobileSidebar isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />

      <Routes>
        <Route path="/" element={<PlaceholderPage title="Vs4autos Home" />} />

        <Route
          path="/services"
          element={<PlaceholderPage title="Vs4autos Services" />}
        />

        <Route
          path="/contact"
          element={<PlaceholderPage title="Contact Vs4autos" />}
        />

        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
