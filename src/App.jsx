import React, { useState, useEffect } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EasterEggModal from "./components/EasterEggModal";
import Home from "./pages/Home";
import About from "./pages/About";
import Cv from "./pages/Cv";
import Portfolio from "./pages/Portfolio";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./App.css";

function App() {
  const [altBackground, setAltBackground] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Påskägg 1: Klick på hemlig knapp i footer
  const handleSecretClick = () => {
    setAltBackground((prev) => !prev);
    alert("🎨 Woah! Du hittade det hemliga påskägget! Bakgrunden ändrades!");
  };

  // Påskägg 2: Skriv in "1337" på tangentbordet
  useEffect(() => {
    let typedKeys = "";

    const handleKeyDown = (e) => {
      typedKeys += e.key;

      if (typedKeys.length > 4) {
        typedKeys = typedKeys.slice(-4);
      }

      if (typedKeys === "1337") {
        setShowModal(true);
        typedKeys = "";
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <Router>
      <div className={`app-container ${altBackground ? "alt-background" : ""}`}>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/cv" element={<Cv />} />
        </Routes>

        <Footer onSecretClick={handleSecretClick} />

        <EasterEggModal show={showModal} onClose={() => setShowModal(false)} />
      </div>
    </Router>
  );
}

export default App;
