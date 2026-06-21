import React from "react";
import TypingParagraph from "./Component/TypingParagraph";
import './App.css';
import {
 FaGithub,
 FaLinkedin,
 FaPhone,
 FaEnvelope,
 FaGraduationCap,
 FaCode,
 FaAward,
 FaBriefcase
} from "react-icons/fa";

function App() {
 return (
  <>
    {/* Dynamic Background Elements
    <div className="bg-animation">
      <div className="bubble"></div>
      <div className="bubble"></div>
      <div className="bubble"></div>
      <div className="bubble"></div>
    </div> */}

  {/* Floating Developer Theme Background Objects */}
    <div className="bg-animation">
      <div className="dev-icon tag-icon">&lt;/&gt;</div>
      <div className="dev-icon code-icon">&#123; &#125;</div>
      <div className="dev-icon bracket-icon">[ ]</div>
      <div className="dev-icon terminal-icon">_&gt;</div>
      <div className="dev-icon atom-icon">&amp;</div>
      <div className="dev-icon database-icon">&#9617;</div>
    </div>

    {/* Navigation */}
    <div className="Upper">
        <a href="#home">Home</a>
        <a href="#About_me">About Me</a>
        <a href="#proj">Projects</a>
        <a href="#connect">Contact</a>
    </div>

    {/* Hero Header Section */}
    <div className="Title" id="home">
      <h1 className="animated-heading">Siddharth Agrawal</h1>
      <TypingParagraph />
    </div>
    
    {/* Main Container to cleanly align sections */}
    <div className="portfolio-container">
      
      {/* About Me Section */}
      <section className="section-card" id="About_me">
        <h3><FaBriefcase /> SUMMARY</h3>
        <p className="summary-text">
          Motivated and enthusiastic Master of Computer Applications (MCA) student with a strong foundation in programming,
          software development, and problem-solving. Passionate about learning emerging technologies and applying 
          technical knowledge in real-world projects. Skilled in programming languages, database management, 
          and web technologies with the ability to work effectively in team environments. Seeking opportunities 
          to enhance practical skills and contribute to organizational growth while building a successful career
          in the IT industry.
        </p>
      </section>

      {/* Skills Section */}
      <section className="section-card">
        <h3><FaCode /> SKILLS</h3>
        <div className="skills-grid">
          <div>
            <h4>Technical Skills</h4>
            <div className="tags">
              <span>C</span>
              <span>Java</span>
              <span>MySQL</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>ReactJS</span>
            </div>
          </div>
          <div>
            <h4>Soft Skills</h4>
            <div className="tags soft-tags">
              <span>Communication Skills</span>
              <span>Teamwork & Collaboration</span>
              <span>Creativity</span>
              <span>Problem-Solving</span>
              <span>Time Management</span>
              <span>Adaptability</span>
              <span>Leadership Skills</span>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="section-card">
        <h3><FaGraduationCap /> EDUCATION</h3>
        <div className="education-timeline">
          <div className="edu-item">
            <div className="edu-header">
              <h4>Masters of Computer Applications</h4>
              <span className="edu-year">Sep 2025 - Jul 2027</span>
            </div>
            <p>GL Bajaj Greater Noida | <strong>CGPA: 8.0</strong></p>
          </div>
          
          <div className="edu-item">
            <div className="edu-header">
              <h4>Bachelors of Computer Applications</h4>
              <span className="edu-year">Apr 2022 - Mar 2025</span>
            </div>
            <p>GL Bajaj Greater Noida | <strong>CGPA: 7.0</strong></p>
          </div>

          <div className="edu-item">
            <div className="edu-header">
              <h4>Higher Secondary Education</h4>
              <span className="edu-year">Apr 2021 - Mar 2022</span>
            </div>
            <p>HVN Khair, (Aligarh) | <strong>Percentage: 80%</strong></p>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-card">
        <h3><FaAward /> ACHIEVEMENTS & CERTIFICATIONS</h3>
        <ul className="custom-list">
          <li>Java Certification</li>
          <li>C Programming Certification</li>
          <li>HTML & CSS Certification</li>
        </ul>
      </section>

      {/* Projects Section */}
      <section className="section-card" id="proj">
        <h3><FaBriefcase /> PROJECTS</h3>
        <div className="project-card">
          <h4>Creation of Online Learning Platform</h4>
          <p className="tech-used"><strong>Technologies Used:</strong> ReactJS, Git, AWS</p>
          <ol className="project-desc">
            <li>Collaborated in a team project to develop a free online learning platform providing educational resources at a single place.</li>
            <li>Developed responsive and interactive user interfaces using ReactJS and worked closely with frontend, backend, and UI/UX team members.</li>
            <li>Used GitHub for version control, code integration, and team collaboration.</li>
            <li>Participated in debugging, testing, and resolving development challenges through team discussions.</li>
            <li>Assisted in deploying the application on AWS with mentor guidance.</li>
            <li>Contributed to future enhancement planning, including course completion certificates and improved learning features.</li>
          </ol>
        </div>
      </section>

      {/* Contact Section */}
      <footer className="Contact-section" id="connect">
        <h3>GET IN TOUCH</h3>
        <div className="contact-grid">
          <a href="tel:9045207896" className="contact-link"><FaPhone /> 9045207896</a>
          <a href="mailto:Siddharth2004agrawal@gmail.com" className="contact-link"><FaEnvelope /> Email</a>
          <a href="https://www.linkedin.com/in/siddharth-agrawal-9131a727b/" target="_blank" rel="noreferrer" className="contact-link"><FaLinkedin /> LinkedIn</a>
          <a href="https://github.com/siddharth2004agrawal" target="_blank" rel="noreferrer" className="contact-link"><FaGithub /> GitHub</a>
          <a href="https://leetcode.com/u/Siddharth_Agrawal2004/" target="_blank" rel="noreferrer" className="contact-link">🚀 LeetCode</a>
        </div>
      </footer>

    </div>
  </>
 );
}

export default App;
