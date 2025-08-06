import React from "react";
import "./Portfolio.css";

const Portfolio = () => {
  return (
    <div className="container">
      <h1 className="name">I'am Vishnu Vikraman</h1>
      <p className="description">
      Enthusiastic and motivated fresher aspiring to become a 
      software developer, with a solid foundation in Python (Flask, Django), Java, and 
      JavaScript. Passionate about building clean, efficient web applications and exploring 
      AI-driven development to solve real-world problems. Gained hands-on experience through 
      academic and personal projects.Eager to contribute to collaborative, full-stack development environments with a strong willingness 
      to learn and grow.
      </p>
      <div className="buttons">
        <a href="#skills" className="btn">Skills</a>
        <a href="#projects" className="btn">Projects</a>
        <a href="#certifications" className="btn">Certifications</a>
        <a href="#contact" className="btn">Contact</a>
      </div>
    </div>
  );
};

export default Portfolio;
