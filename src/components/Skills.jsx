import React from "react";
import { FaPython, FaJs, FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiDjango } from "react-icons/si";
import "../App.css";

const Skills = () => {
  const skills = [
    { name: "Python", icon: <FaPython /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "Django", icon: <SiDjango /> },
    { name: "React", icon: <FaReact /> },
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> }
  ];

  return (
    <section id="skills" className="section">
      <h2>My Skills</h2>
      <p className="skills-desc">
        These are the technologies and tools I use to build modern web
        applications and software solutions.
      </p>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-icon">{skill.icon}</div>
            <h4>{skill.name}</h4>
          </div>
        ))}
              </div>
    </section>
  );
};

export default Skills;