import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./Footer/Footer";

import Home from "./Pages/Home";
import Destination from "./Pages/Destination";
import HeritagePage from "./Pages/Heritage";
import WildlifePage from "./Pages/Wildlife";
import ExperiencesPage from "./Pages/Experiences";
import About from "./Pages/About";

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

