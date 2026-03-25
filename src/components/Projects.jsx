import React from "react";
import "../App.css";

const Projects = () => {
  const projects = [
    {
      title: "AI Study Planner",
      desc: "Smart study planner built with Python and React",
      github: "https://github.com/aayuska/ai-study-planner",
      demo: "https://ai-study-planner.netlify.app"
    },
    {
      title: "Django E-commerce Store",
      desc: "Online shopping website using Django and SQLite",
      github: "https://github.com/aayuska/django-ecommerce",
      demo: "https://django-ecommerce.netlify.app"
    },
    {
      title: "React Chat Application",
      desc: "Real-time chat app built with React and Firebase",
      github: "https://github.com/aayuska/react-chat-app",
      demo: "https://react-chat-app.netlify.app"
    },
    {
      title: "Python Blog API",
      desc: "REST API blog system using Django REST Framework",
      github: "https://github.com/aayuska/python-blog-api",
      demo: "https://python-blog-api.netlify.app"
    },
       {
      title: "Portfolio Website v2",
      desc: "Modern portfolio built with React and Vite",
      github: "https://github.com/aayuska/portfolio-v2",
      demo: "https://portfolio-v2.netlify.app"
    }
  ];
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.desc}</p>

            <div className="project-buttons">
              <a href={project.github} target="_blank" rel="noreferrer" className="btn">
                GitHub
              </a>
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn">
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
