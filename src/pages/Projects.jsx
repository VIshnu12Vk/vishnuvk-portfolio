import React from 'react';
import './Projects.css'; // Optional: For styling if you create a CSS file
import ResumeParser from '../images/resumeparser.png';
import Fileorganizer from '../images/FileOrganizer.png';
import DepressionDetection from '../images/depression_project.jpg';
import DeseasePrediction from '../images/DeseasPrediction.png';

const Projects = () => {
  return (
    <div id="projects" className="projects-page">
      <h1 style={{ fontSize: '48px', textAlign: 'center', marginBottom: '40px' }}>My Projects</h1>

      {/* Project 1 */}
      <div className="project-container" style={{ marginBottom: '40px' }}>
        <img src={ResumeParser} alt="Project 1" style={{ width: '100%', maxWidth: '200px' }} />
        <h2>Resume Parser Job Matcher</h2>
        <p>Resume Parser helps you parse and analyze resumes against a job description to find the best-matched candidates for a job vacancy.</p>
        <p><strong>Tools Used:</strong> Python, streamlit, spacy, Fpdf, pandas, python-docx</p>
        <a href="https://github.com/VIshnu12Vk/python-RESUME-PARSER" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
      </div>

      {/* Project 2 */}
      <div className="project-container" style={{ marginBottom: '40px' }}>
        <img src={Fileorganizer} alt="Project 2" style={{ width: '100%', maxWidth: '200px' }} />
        <h2>Automatic File Organizer</h2>
        <p>File Organizer is a Python-based utility that automates the process of organizing 
          files within a selected folder. It helps users maintain a tidy and efficient workspace by 
          sorting files into designated subfolders based on their type (e.g. PDFs, images, documents, etc.).</p>
        <p><strong>Tools Used:</strong> Python, shutil, re</p>
        <a href="https://github.com/VIshnu12Vk/python-File-Organizer" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
      </div>

      {/* Project 3 */}
      <div className="project-container" style={{ marginBottom: '40px' }}>
        <img src={DepressionDetection} alt="Project 3" style={{ width: '100%', maxWidth: '200px' }} />
        <h2>Depresssion Detection System</h2>
        <p>Final project in the list. It showcases advanced features and creative UI decisions.</p>
        <p><strong>Tools Used:</strong> React, Tailwind CSS, Firebase</p>
        <a href="https://github.com/VIshnu12Vk/project2_depression" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
      </div>
      <div className="project-container" style={{ marginBottom: '40px' }}>
        <img src={DeseasePrediction} alt="Project 3" style={{ width: '100%', maxWidth: '200px' }} />
        <h2>disease prediction System</h2>
        <p>Final project in the list. It showcases advanced features and creative UI decisions.</p>
        <p><strong>Tools Used:</strong> Python, Django, Jinja, CSS, Firebase</p>
        <a href="https://github.com/VIshnu12Vk/project_python" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
      </div>
    </div>
  );
};

export default Projects;
