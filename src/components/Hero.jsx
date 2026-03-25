import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "../App.css";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">

        <div className="hero-image">
          <img src="/profile.jpeg" alt="Aayuska Bhandari" />
        </div>

   
        <div className="hero-content">
          <h1>
            Hello, I'm <span>Aayuska Bhandari</span> 👋
          </h1>

          <h3 className="hero-role">
            💻 Computer Engineering Student | 🚀 React & Django Developer
          </h3>

          <p className="hero-desc">
            I am a passionate Computer Engineering student who enjoys building
            modern and user-friendly web applications. I focus on creating clean
            UI, efficient backend systems.
            designs.
          </p>
                    <p className="hero-desc">
            I work mainly with <b>Python, JavaScript, Django, and React</b> and I
            am always exploring new technologies, improving my coding skills,
            and building creative digital solutions.
          </p>

          <div className="hero-buttons">
            <button className="btn">View Projects</button>
            <button className="btn btn-outline">Download CV</button>
          </div>

          <div className="social-icons">
            <a href="https://github.com/aayuska" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:aayuskabhandari66@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;