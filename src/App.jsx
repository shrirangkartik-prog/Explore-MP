
import Navbar from "./components/Navbar/Navbar";
import Hero from "./Hero/Hero";
import Destinations from "./Destinations/Destinations";
import Heritage from "./Heritage/Heritage";
import Wildlife from "./Wildlife/Wildlife";
import Experiences from "./Experiences/Experiences";
import Footer from "./Footer/Footer";
function App() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Hero />
        <Destinations />
        <Heritage />
        <Wildlife />
        <Experiences />
        <Footer />

      </main>
    </>
  );
}

export default App;

