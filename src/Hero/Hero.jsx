import "./Hero.css";
import heroImage from "../assets/hero-mp.png";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
    </section>
  );
}

export default Hero;