import React from "react";
import HTMLFlipBook from "react-pageflip";
import "./Book.css";

const Book = () => {
  return (
    <div className="book-wrapper">
      <div className="background-decoration"></div>
      <div className="book-container">
        <HTMLFlipBook
          width={650}
          height={900}
          size="stretch"
          minWidth={500}
          maxWidth={800}
          minHeight={650}
          maxHeight={1000}
          maxShadowOpacity={0.5}
          showCover
          mobileScrollSupport={false}
          flippingTime={1000}
          usePortrait={false}
          startPage={0}
          drawShadow={true}
          className="flipbook"
        >
          {/* FRONT COVER */}
          <div className="page front-cover">
            <div className="cover-content">
              <div className="cover-decoration"></div>
              <div className="profile-image">
                <div className="profile-placeholder">DS</div>
              </div>
              <h1 className="cover-name">DIVYA SONER</h1>
              <div className="cover-divider"></div>
              <h2 className="cover-title">Software Developer</h2>
              <p className="cover-specialization">MERN Stack & Data Analytics</p>
              <div className="cover-contact">
                <span className="contact-item">
                  <i className="icon-email">✉</i> sonerdivya6@gmail.com
                </span>
                <span className="contact-item">
                  <i className="icon-phone">📱</i> +91 9753954341
                </span>
                <span className="contact-item">
                  <i className="icon-location">📍</i> Indore, India
                </span>
              </div>
              <div className="cover-footer">Portfolio 2025</div>
            </div>
          </div>

          {/* PAGE 1: ABOUT ME */}
          <div className="page content-page">
            <div className="page-header">
              <div className="page-number">01</div>
              <h2 className="page-title">About Me</h2>
            </div>
            <div className="page-content">
              <p className="intro-text">
                A passionate and ambitious <strong>Software Developer</strong> with expertise in
                <strong> MERN Stack</strong> and <strong>Data Analytics</strong>.
                Currently pursuing B.Tech in Computer Science & Information Technology at IES IPS Academy, Indore.
              </p>
              <div className="objective-box">
                <h3>Career Objective</h3>
                <p>
                  To secure an entry-level position as a software developer in a dynamic IT company where I can apply my programming skills,
                  learn from experienced professionals, and contribute to innovative projects that drive business growth and technological advancements.
                </p>
              </div>
              <div className="highlights-grid">
                <div className="highlight-card">
                  <div className="highlight-icon">🎓</div>
                  <div className="highlight-text">85.50% CGPA</div>
                </div>
                <div className="highlight-card">
                  <div className="highlight-icon">💼</div>
                  <div className="highlight-text">2+ Internships</div>
                </div>
                <div className="highlight-card">
                  <div className="highlight-icon">🚀</div>
                  <div className="highlight-text">5+ Projects</div>
                </div>
              </div>
            </div>
          </div>

          {/* PAGE 2: CONTACT */}
          <div className="page content-page">
            <div className="page-header">
              <div className="page-number">02</div>
              <h2 className="page-title">Get In Touch</h2>
            </div>
            <div className="page-content">
              <div className="contact-grid">
                <a href="mailto:sonerdivya6@gmail.com" className="contact-card email">
                  <div className="card-icon">✉</div>
                  <div className="card-content">
                    <div className="card-label">Email</div>
                    <div className="card-value">sonerdivya6@gmail.com</div>
                  </div>
                </a>
                <a href="tel:+919753954341" className="contact-card phone">
                  <div className="card-icon">📱</div>
                  <div className="card-content">
                    <div className="card-label">Phone</div>
                    <div className="card-value">+91 9753954341</div>
                  </div>
                </a>
                <div className="contact-card location">
                  <div className="card-icon">📍</div>
                  <div className="card-content">
                    <div className="card-label">Location</div>
                    <div className="card-value">Indore, Madhya Pradesh<br />India</div>
                  </div>
                </div>
                <a href="https://www.linkedin.com/in/divya-soner-5aa937304" target="_blank" rel="noopener noreferrer" className="contact-card linkedin">
                  <div className="card-icon">in</div>
                  <div className="card-content">
                    <div className="card-label">LinkedIn</div>
                    <div className="card-value">divya-soner-5aa937304</div>
                  </div>
                </a>
                <a href="https://github.com/divyasoner" target="_blank" rel="noopener noreferrer" className="contact-card github">
                  <div className="card-icon">⬡</div>
                  <div className="card-content">
                    <div className="card-label">GitHub</div>
                    <div className="card-value">github.com/divyasoner</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* PAGE 3: EDUCATION */}
          <div className="page content-page">
            <div className="page-header">
              <div className="page-number">03</div>
              <h2 className="page-title">Education</h2>
            </div>
            <div className="page-content">
              <div className="education-timeline">
                <div className="education-item">
                  <div className="education-year">2022 - 2026</div>
                  <div className="education-content">
                    <h3>Bachelor of Technology</h3>
                    <p className="education-field">Computer Science & Information Technology</p>
                    <p className="education-institute">IES IPS Academy, Indore</p>
                    <div className="education-score">CGPA: 85.50%</div>
                  </div>
                </div>
                <div className="education-divider"></div>
                <div className="education-item">
                  <div className="education-year">2022</div>
                  <div className="education-content">
                    <h3>Senior Secondary (XII)</h3>
                    <p className="education-field">MP Board</p>
                    <p className="education-institute">St. Jude's Co-Ed School, Indore</p>
                    <div className="education-score">Percentage: 85.60%</div>
                  </div>
                </div>
                <div className="education-divider"></div>
                <div className="education-item">
                  <div className="education-year">2020</div>
                  <div className="education-content">
                    <h3>Secondary (X)</h3>
                    <p className="education-field">MP Board</p>
                    <p className="education-institute">St. Jude's Co-Ed School, Indore</p>
                    <div className="education-score">Percentage: 94.33%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PAGE 4: INTERNSHIP EXPERIENCE */}
          <div className="page content-page">
            <div className="page-header">
              <div className="page-number">04</div>
              <h2 className="page-title">Internship Experience</h2>
            </div>
            <div className="page-content">
              <div className="experience-card">
                <div className="exp-header">
                  <h3>MERN Stack Developer</h3>
                  <span className="exp-badge">Internship</span>
                </div>
                <ul className="exp-list">
                  <li>Built frontend for Online Bakery Project using React.js, HTML & CSS</li>
                  <li>Implemented JWT-based authentication (Sign-up, Login, Logout)</li>
                  <li>Created RESTful APIs with Express.js and MongoDB</li>
                  <li>Applied CRUD operations across multiple modules</li>
                  <li>Strengthened understanding of routing & state management</li>
                </ul>
              </div>
            
            </div>
          </div>

          {/* PAGE 5: TECHNICAL SKILLS */}
          <div className="page content-page">
            <div className="page-header">
              <div className="page-number">05</div>
              <h2 className="page-title">Technical Skills</h2>
            </div>
            <div className="page-content">
              <div className="skills-grid">
                <div className="skill-category frontend">
                  <div className="skill-header">
                    <span className="skill-icon">🎨</span>
                    <h3>Frontend</h3>
                  </div>
                  <div className="skill-tags">
                    <span className="skill-tag">HTML5</span>
                    <span className="skill-tag">CSS3</span>
                    <span className="skill-tag">JavaScript</span>
                    <span className="skill-tag">React.js</span>
                    <span className="skill-tag">Redux</span>
                    <span className="skill-tag">Responsive Design</span>
                  </div>
                </div>
                <div className="skill-category backend">
                  <div className="skill-header">
                    <span className="skill-icon">⚙️</span>
                    <h3>Backend</h3>
                  </div>
                  <div className="skill-tags">
                    <span className="skill-tag">Node.js</span>
                    <span className="skill-tag">Express.js</span>
                    <span className="skill-tag">MongoDB</span>
                    <span className="skill-tag">MySQL</span>
                    <span className="skill-tag">REST APIs</span>
                    <span className="skill-tag">JWT Auth</span>
                  </div>
                </div>
                <div className="skill-category analytics">
                  <div className="skill-header">
                    <span className="skill-icon">📊</span>
                    <h3>Data Analytics</h3>
                  </div>
                  <div className="skill-tags">
                    <span className="skill-tag">Python</span>
                    <span className="skill-tag">Pandas</span>
                    <span className="skill-tag">NumPy</span>
                    <span className="skill-tag">Power BI</span>
                    <span className="skill-tag">MS Excel</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PAGE 6: PROJECTS - MERN */}
          <div className="page content-page">
            <div className="page-header">
              <div className="page-number">06</div>
              <h2 className="page-title">MERN Projects</h2>
            </div>
            <div className="page-content">
              <div className="projects-list">
                <div className="project-item">
                  <div className="project-header">
                    <h3>Student Management System</h3>
                    <span className="project-level">Full Stack</span>
                  </div>
                  <p className="project-description">
                    Complete application with authentication and CRUD operations using React, Node.js, Express.js, and MongoDB.
                  </p>
                  <div className="project-tech">
                    <span>React</span>
                    <span>Node.js</span>
                    <span>Express</span>
                    <span>MongoDB</span>
                  </div>
                </div>
                <div className="project-item">
                  <div className="project-header">
                    <h3>E-Commerce Cart Application</h3>
                    <span className="project-level">React + Redux</span>
                  </div>
                  <p className="project-description">
                    Implemented global state management with Add to Cart, quantity control, total price calculation, and Stripe Checkout integration.
                  </p>
                  <div className="project-tech">
                    <span>React</span>
                    <span>Redux</span>
                    <span>Stripe API</span>
                  </div>
                </div>
                <div className="project-item">
                  <div className="project-header">
                    <h3>Online Bakery Website</h3>
                    <span className="project-level">MERN</span>
                  </div>
                  <p className="project-description">
                    Full-stack e-commerce platform for bakery products with user authentication and order management.
                  </p>
                  <div className="project-tech">
                    <span>MongoDB</span>
                    <span>Express</span>
                    <span>React</span>
                    <span>Node.js</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PAGE 7: PROJECTS - ANALYTICS */}
          <div className="page content-page">
            <div className="page-header">
              <div className="page-number">07</div>
              <h2 className="page-title">Analytics Projects</h2>
            </div>
            <div className="page-content">
              <div className="analytics-showcase">
                <div className="analytics-card">
                  <div className="analytics-icon">📦</div>
                  <h3>Amazon Sales Dashboard</h3>
                  <p>Interactive Power BI dashboard visualizing sales data, customer metrics, and product performance.</p>
                  <div className="analytics-tools">
                    <span>Power BI</span>
                    <span>Pandas</span>
                  </div>
                </div>
                <div className="analytics-card">
                  <div className="analytics-icon">🎵</div>
                  <h3>Spotify Streaming Dashboard</h3>
                  <p>Music streaming analytics dashboard with user engagement patterns and listening trends.</p>
                  <div className="analytics-tools">
                    <span>Power BI</span>
                    <span>Python</span>
                  </div>
                </div>
                <div className="analytics-card">
                  <div className="analytics-icon">🛒</div>
                  <h3>Shopify Analytics Dashboard</h3>
                  <p>E-commerce analytics tracking sales, inventory, and customer behavior metrics.</p>
                  <div className="analytics-tools">
                    <span>Power BI</span>
                    <span>Excel</span>
                  </div>
                </div>
                <div className="analytics-card">
                  <div className="analytics-icon">🛍️</div>
                  <h3>Amazon Clone UI</h3>
                  <p>Responsive e-commerce website clone replicating Amazon's user interface.</p>
                  <div className="analytics-tools">
                    <span>HTML</span>
                    <span>CSS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PAGE 8: CERTIFICATIONS & ACHIEVEMENTS */}
          <div className="page content-page">
            <div className="page-header">
              <div className="page-number">08</div>
              <h2 className="page-title">What I Bring</h2>
            </div>
            <div className="page-content">
              <div className="qualities-grid">
                <div className="quality-item">
                  <div className="quality-icon">💡</div>
                  <h3>Problem Solving</h3>
                  <p>Strong analytical thinking with ability to break down complex problems and develop efficient solutions.</p>
                </div>
                <div className="quality-item">
                  <div className="quality-icon">🤝</div>
                  <h3>Team Collaboration</h3>
                  <p>Excellent communication skills and experience working in team environments during internships and projects.</p>
                </div>
                <div className="quality-item">
                  <div className="quality-icon">📚</div>
                  <h3>Continuous Learning</h3>
                  <p>Passionate about staying updated with latest technologies and industry best practices.</p>
                </div>
                <div className="quality-item">
                  <div className="quality-icon">🎯</div>
                  <h3>Result Oriented</h3>
                  <p>Focused on delivering quality work within deadlines while maintaining attention to detail.</p>
                </div>
              </div>
              <div className="languages-section">
                <h3>Languages</h3>
                <div className="language-tags">
                  <span>English (Professional)</span>
                  <span>Hindi (Native)</span>
                </div>
              </div>
            </div>
          </div>

          {/* BACK COVER */}
          <div className="page back-cover">
            <div className="back-cover-content">
              <h2>Thank You</h2>
              <p>for viewing my portfolio</p>
              <div className="back-cover-divider"></div>
              <div className="qr-section">
                <p>I look forward to discussing how I can contribute to your team.</p>
              </div>
              <div className="contact-summary">
                <a href="mailto:sonerdivya6@gmail.com" className="contact-link">sonerdivya6@gmail.com</a>
                <a href="https://www.linkedin.com/in/divya-soner-5aa937304" target="_blank" rel="noopener noreferrer" className="contact-link">LinkedIn</a>
                <a href="https://github.com/divyasoner" target="_blank" rel="noopener noreferrer" className="contact-link">GitHub</a>
              </div>
              <div className="back-footer">
                <p>© 2025 Divya Soner | All Rights Reserved</p>
                <p className="tagline">Building Digital Experiences</p>
              </div>
            </div>
          </div>
        </HTMLFlipBook>
      </div>
    </div>
  );
};

export default Book;
