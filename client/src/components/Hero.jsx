import profile from "../assets/profile.jpg";
import resume from "../assets/resume.pdf";
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <img
          src={profile}
          alt="Profile"
          className="profile-image"
        />

      </div>

      <div className="hero-right">

        <h1>Hi, I'm Hrishitha </h1>

        <h2>Frontend Developer</h2>
<p>
  Computer Science Engineering student passionate about
  web development and modern technologies.
</p>
        <div className="hero-buttons">
      <a href={resume} download>
          <button>Download Resume</button>
      </a> 
      <a href="#contact">
          <button>Contact Me</button>
      </a>
        </div>

      </div>

    </section>
  );
}

export default Hero;