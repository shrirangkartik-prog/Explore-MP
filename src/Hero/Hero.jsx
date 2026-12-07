import "./Hero.css";
import heroImage from "../assets/hero-mp.png";
import heroMobile from "../assets/hero-mobile.png";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        "--hero-desktop": `url(${heroImage})`,
        "--hero-mobile": `url(${heroMobile})`,
      }}

    >
    </section>
  );
}

export default Hero;
