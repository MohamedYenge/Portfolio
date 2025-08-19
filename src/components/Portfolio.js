import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin,FaDatabase,FaCode, FaTwitter, FaEnvelope, FaDocker, FaServer, FaCloud, FaRobot, FaPython, FaExternalLinkAlt } from 'react-icons/fa';
import './Portfolio.css';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          setActiveSection(section.getAttribute('id'));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! (This is a demo, form is non-functional)');
    e.target.reset();
  };

  return (
    <div className="portfolio">
      {/* Header & Navigation */}
      <header className="header">
        <div className="container">
          <nav className="nav">
            <div className="logo">Mohamed Yenge Taleb Ahmed</div>
            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li><a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => scrollToSection('home')}>Home</a></li>
              <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''} onClick={() => scrollToSection('skills')}>Skills</a></li>
              <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={() => scrollToSection('projects')}>Projects</a></li>
              <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={() => scrollToSection('contact')}>Contact</a></li>
            </ul>
            <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Hi, I'm <span className="highlight">Mohamed Yenge</span></h1>
            <p>A passionate Software Engineering(Software Developer) specializing in building exceptional digital experiences. With a focus on responsive design and clean code, I bring ideas to life in the browser.</p>
            <button className="btn" onClick={() => scrollToSection('projects')}>View My Work</button>
          </div>
          <div className="hero-image">
            <img src="images/image1.jpeg" alt="Mohamed Yenge Developer" />
            <div className="hero-badge badge-1">Kubernetes</div>
            <div className="hero-badge badge-2">Generative AI</div>
            <div className="hero-badge badge-3">OpenShift</div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <div className="section-title">
            <h2>My Skills</h2>
          </div>
          <div className="skills-grid">
             <div className="skill-card">
              <div className="skill-icon">
                <FaServer />
              </div>
              <h3>Backend Development</h3>
              <p>Node.js, Express, Python, Django, Flask ,Java, Spring Boot, RESTful APIs</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <FaCode />
              </div>
              <h3>Frontend Development</h3>
              <p>HTML, CSS, JavaScript, React, Bootsrap, Responsive Design</p>
            </div>
             <div className="skill-card">
              <div className="skill-icon">
                <FaDatabase />
              </div>
              <h3>Database Management</h3>
              <p>MySQL, PostgreSQL, MongoDB, Firebase, Database Design</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <FaDocker />
              </div>
              <h3>Containerization</h3>
              <p>Docker, Kubernetes, OpenShift, Container Orchestration</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <FaCloud />
              </div>
              <h3>Cloud & Serverless</h3>
              <p>IBM Cloud Engine, Serverless Architecture, Cloud Deployment, Microservices</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <FaRobot />
              </div>
              <h3>Generative AI</h3>
              <p>AI Model Development, NLP, Transformers, Generative Applications, AI Integration</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-title">
            <h2>My Projects</h2>
          </div>
          <div className="projects-grid">
            <div class="project-card">
  <div class="project-image">
    <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Book Review Application" />
  </div>
  <div class="project-content">
    <h3>Express Book Review Platform</h3>
    <p>A full-stack book review application built with Express.js, featuring user authentication, review management, and book recommendations.</p>
    <div class="project-links">
      <a href="https://github.com/MohamedYenge/expressBookReviews.git"><FaGithub /> GitHub</a>
    </div>
  </div>
</div>
            <div class="project-card">
  <div class="project-image">
    <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="E-Plant Shopping Application" />
  </div>
  <div class="project-content">
    <h3>E-Plant Shopping Platform</h3>
    <p>An e-commerce platform for plant enthusiasts built with MERN stack, featuring product catalog, shopping cart, and purchase processing.</p>
    <div class="project-links">
      <a href="https://github.com/MohamedYenge/e-plantShopping"><FaGithub /> GitHub</a>
    </div>
  </div>
</div>
            <div className="project-card">
              <div className="project-image">
                <img src="https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="AI Application" />

              </div>
              <div className="project-content">
                <h3>Generative AI Content Platform</h3>
                <p>An AI-powered content generation platform using advanced NLP models to create Sentiment Analyzer.</p>
                <div className="project-links">
                  <a href="https://github.com/MohamedYenge/xrwvm-fullstack_developer_capstone/blob/main/server/djangoapp/microservices/app.py"><FaGithub /> GitHub</a>
                  
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80" alt="Serverless Architecture" />
              </div>
              <div className="project-content">
                <h3>Serverless Microservices</h3>
                <p>A cloud-native application built with serverless architecture on IBM Cloud Engine, featuring auto-scaling .</p>
                <div className="project-links">
                  <a href="https://github.com/MohamedYenge/xrwvm-fullstack_developer_capstone/blob/main/server/database/Dockerfile"><FaGithub /> GitHub</a>
                 
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-title">
            <h2>Contact Me</h2>
          </div>
          <div className="contact-container">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <FaEnvelope />
                </div>
                <div>
                  <h3>Email</h3>
                  <p>mohamedyenge.talebahmed@fss.u-sfax.tn</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <FaLinkedin />
                </div>
                <div>
                  <h3>LinkedIn</h3>
                  <p>linkedin.com/in/mohamed-yenge-taleb-ahmed-904095338</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <FaGithub />
                </div>
                <div>
                  <h3>GitHub</h3>
                  <p>github.com/mohamedyenge</p>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" className="btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="social-links">
            <a href="#"><FaGithub /></a>
            <a href="#"><FaLinkedin /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaEnvelope /></a>
          </div>
          <p className="copyright">&copy; 2023 Mohamed Yenge Taleb Ahmed. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;