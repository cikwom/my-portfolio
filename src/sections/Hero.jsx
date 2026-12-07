import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <p className="hero-intro">HELLO, I'M CHRISTOPHER 👋</p>

      <h1>
        Building today.
        <br />
        <span>Working towards tomorrow.</span>
      </h1>

      <p className="hero-description">
        I'm an aspiring AI and Backend Engineer, learning,
        building real-world projects, and documenting my
        journey into technology.
      </p>

        <div className="hero-buttons">
          <Link to="/projects" className="primary-btn">
           Explore my work ↗
          </Link>

         <Link to="/contact" className="secondary-btn">
          Get in touch
         </Link>
        </div>

       </section>
  );
}
export default Hero;