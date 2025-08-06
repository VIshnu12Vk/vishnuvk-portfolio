import React from 'react';
import './Contacts.css';

const Contacts = () => {
  return (
    <div id="contact" className="contacts-page">
      <h1 className="contacts-heading">Contact</h1>
      <div className="contact-links">
        {/* Email */}
        <a href="mailto:your.vishnuvikraman12@gmail.com" className="contact-item" target="_blank" rel="noopener noreferrer">
          📧 vishnuvikraman12@gmail.com
        </a>

        {/* GitHub */}
        <a href="https://github.com/VIshnu12Vk" className="contact-item" target="_blank" rel="noopener noreferrer">
          💻 GitHub Profile
        </a>

        {/* LinkedIn */}
        <a  className="contact-item" target="_blank" rel="noopener noreferrer">
          🔗 LinkedIn Profile
        </a>
      </div>
    </div>
  );
};

export default Contacts;
