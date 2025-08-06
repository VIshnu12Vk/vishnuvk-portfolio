import React from 'react';
import './Certification.css'; 
import GenAi from '../images/genai.jpg';
import Analytics from '../images/analytics.jpg';
import Appsecurity from '../images/Appsecurity.jpg';
import cert1 from '../images/analytics.jpg';
import cert2 from '../images/genai.jpg';
import cert3 from '../images/Appsecurity.jpg';

const Certification = () => {
  return (
    <div id="certifications" className="certification-page">
      <h1 className="certification-heading">Certification</h1>
      <div className="certification-row">
        {/* Certification 1 */}
        <div className="certification-card">
          <img src={Analytics} alt="Certification 1" />
          <p>GenAI Data	Analytics	Job	Simulation</p>
        </div>

        {/* Certification 2 */}
        <div className="certification-card">
          <img src={GenAi} alt="Certification 2" />
          <p> Introduction to Generative A</p>
        </div>

        {/* Certification 3 */}
        <div className="certification-card">
          <img src={Appsecurity} alt="Certification 3" />
          <p>Appication Security</p>
        </div>
      </div>
    </div>
  );
};

export default Certification;
