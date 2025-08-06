import React from 'react';
import './Skills.css';
import Python from '../images/python.png';
import Java from '../images/java.png';
import C from '../images/c.png';
import javasscript from '../images/javascript.png';
import Django from '../images/django.jpg';
import Re_act from '../images/react.png';
import MongoDB from '../images/mongodb.jpg';
import Mysql from '../images/mysql.png';
import PostMan from '../images/postman.png';
import Vscode from '../images/vscode.png';
import Git from '../images/git.png';

const Skills = () => {
  return (
    <div id="skills" className="skills-page">
      <h1 className="skills-heading">My Skills</h1>

      <div className="skills-sections">
        {/* Frontend Section */}
        <div className="skills-section">
          <h2 className="section-title">Languages</h2>
          <div className="skills-list">
            <div className="skill-container">
              <img src={Python} alt="Python" className="skill-image" />
              <p className="skill-name">Python</p>
            </div>
            <div className="skill-container">
              <img src={Java} alt="HTML5" className="skill-image" />
              <p className="skill-name">Java</p>
            </div>
            <div className="skill-container">
              <img src={javasscript} alt="CSS3" className="skill-image" />
              <p className="skill-name">JS</p>
            </div>
            <div className="skill-container">
              <img src={C} alt="CSS3" className="skill-image" />
              <p className="skill-name">C</p>
            </div>
          </div>
        </div>

        {/* Backend Section */}
        <div className="skills-section">
          <h2 className="section-title">Frameworks</h2>
          <div className="skills-list">
            <div className="skill-container">
              <img src={Django} alt="Node.js" className="skill-image" />
              <p className="skill-name">Django</p>
            </div>
            <div className="skill-container">
              <img src={Re_act} alt="Express" className="skill-image" />
              <p className="skill-name">React</p>
            </div>
          </div>
        </div>

        {/* Database Section */}
        <div className="skills-section">
          <h2 className="section-title">Database</h2>
          <div className="skills-list">
            <div className="skill-container">
              <img src={MongoDB} alt="MongoDB" className="skill-image" />
              <p className="skill-name">MongoDB</p>
            </div>
            <div className="skill-container">
              <img src={Mysql} alt="PostgreSQL" className="skill-image" />
              <p className="skill-name">Mysql</p>
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="skills-section">
          <h2 className="section-title">Libraries & Tools</h2>
          <div className="skills-list">
            <div className="skill-container">
              <img src={Git}alt="Git" className="skill-image" />
              <p className="skill-name">Git</p>
            </div>
            <div className="skill-container">
              <img src={Vscode} alt="VS Code" className="skill-image" />
              <p className="skill-name">VS Code</p>
            </div>
            <div className="skill-container">
              <img src={PostMan} alt="VS Code" className="skill-image" />
              <p className="skill-name">Postman</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
