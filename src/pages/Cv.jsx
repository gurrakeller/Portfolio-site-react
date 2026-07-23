import React from "react";
import cvData from "../data/cvData.json";

function Cv() {
  return (
    <div className="container">
      <header>
        <h1>GUSTAV KELLER</h1>
        <div className="subtitle">.NET Developer • IT Enthusiast</div>
        <div className="contact-info">
          <span><i className="fas fa-phone"></i> +46 72 227 06 36</span>
          <a href="mailto:gustavk1@live.se"><i className="fas fa-envelope"></i> gustavk1@live.se</a>
          <span><i className="fas fa-map-marker-alt"></i> Lundborgsesplanaden 12F</span>
          <a href="#"><i className="fab fa-linkedin"></i> LinkedIn</a>
        </div>
      </header>

      {/* Sammanfattning */}
      <section>
        <h2>Professional Summary</h2>
        <p>{cvData.summary}</p>
      </section>

      {/* Kompetenser */}
      <section>
        <h2>Expertise</h2>
        <div className="skills-container">
          <div className="skill-card">
            <h3>Technical</h3>
            {cvData.skills.technical.map((skill, index) => (
              <div key={index} className="skill-tag">{skill}</div>
            ))}
          </div>
          <div className="skill-card">
            <h3>Professional</h3>
            {cvData.skills.professional.map((skill, index) => (
              <div key={index} className="skill-tag">{skill}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Arbetslivserfarenhet - Genereras dynamiskt från JSON */}
      <section>
        <h2>Professional Experience</h2>
        {cvData.experience.map((job) => (
          <div key={job.id} className="job">
            <div className="job-header">
              <span className="job-title">{job.title}</span>
              <span className="job-date">{job.period}</span>
            </div>
            <ul>
              {job.tasks.map((task, idx) => (
                <li key={idx}>{task}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Utbildning - Genereras dynamiskt från JSON */}
      <section>
        <h2>Education</h2>
        {cvData.education.map((edu) => (
          <div key={edu.id} className="job">
            <div className="job-header">
              <span className="job-title">{edu.title}</span>
              <span className="job-date">{edu.period}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Cv;
