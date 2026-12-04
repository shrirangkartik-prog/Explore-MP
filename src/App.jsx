
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./Footer/Footer";

import Home from "./Pages/home";
import Destination from "./Pages/destination";
import HeritagePage from "./Pages/heritage";
import WildlifePage from "./Pages/wildlife";
import ExperiencesPage from "./Pages/experiences";
import About from "./Pages/about";

import "./App.css";

function App() {

  useEffect(() => {
    alert("WELCOME TO Explore-MP");
  }, []);

  return (
    <BrowserRouter>
      <header>
        <Navbar />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destination />} />
          <Route path="/heritage" element={<HeritagePage />} />
          <Route path="/wildlife" element={<WildlifePage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </main>

    </BrowserRouter>
  );
}

export default App;

