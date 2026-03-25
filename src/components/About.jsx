import React from "react";
import { FaCode, FaLaptopCode, FaHeart, FaGraduationCap, FaLightbulb } from "react-icons/fa";
import "../App.css";

const About = () => {
  return (
    <section id="about" className="section">
      <h2>About Myself</h2>

      <div className="about-container">
        <div className="about-image">
        
        </div>

        <div className="about-text">
          <p>
            👋 Hello! I'm <strong>Aayuska Bhandari</strong>, a Computer Engineering
            student passionate about software development and modern web
            technologies.
          </p>

          <p>
            <FaLaptopCode /> I enjoy building full-stack web applications using
            <b> Python, JavaScript, Django, and React</b>.
          </p>
          <p>
            <FaCode /> I focus on writing clean, efficient, and scalable code
            while creating attractive user interfaces.
          </p>

          <p>
            <FaGraduationCap /> Currently studying Computer Engineering and
            exploring backend systems, APIs, and frontend UI design.
          </p>

          <p>
            <FaLightbulb /> I enjoy solving real-world problems through coding
            and continuously learning new tools and technologies.
          </p>

          <p>
            <FaHeart /> My goal is to become a skilled full-stack developer and
            build impactful digital products.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;