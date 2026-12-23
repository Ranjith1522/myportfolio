
import { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    'Angular',
    'React',
    'JavaScript',
    'TypeScript',
    'HTML5',
    'CSS3',
    'RxJS',
    'REST API',
    'Git',
    'GitHub'
  ];

  const projects = [
    {
      title: 'HRMS Dashboard',
      category: 'Angular Application',
      description:
        'A human resource management dashboard featuring employee overview, reusable components, routing and service-based data management.',
      technologies: ['Angular 18', 'TypeScript', 'SCSS']
    },
    {
      title: 'Flight Tracking Application',
      category: 'Frontend Application',
      description:
        'A flight tracking dashboard displaying flight information, status, KPIs and map-based flight details.',
      technologies: ['Angular', 'RxJS', 'Leaflet']
    },
    {
      title: 'React Portfolio',
      category: 'Personal Project',
      description:
        'A responsive developer portfolio showcasing my technical skills, projects and professional experience.',
      technologies: ['React', 'JavaScript', 'CSS']
    }
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          Ranjith<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(
            item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </nav>
      </header>

      {/* HOME */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="intro">HELLO, I'M</p>

          <h1>
            Ranjith Kumar
            <br />
            <span>Kankati</span>
          </h1>

          <h2>Frontend Developer</h2>

          <p className="hero-description">
            I am a Frontend Developer with 4 years of experience
            building responsive and user-friendly web applications
            using Angular, JavaScript and TypeScript.
            Currently expanding my expertise in React.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              Explore Projects ↗
            </a>

            <a href="#contact" className="btn secondary">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">RK</div>
          <h3>Frontend Developer</h3>
          <p>Building interfaces with purpose.</p>

          <div className="code-box">
            <p><span>const</span> developer = {'{'}</p>
            <p>&nbsp; name: "Ranjith",</p>
            <p>&nbsp; experience: "4 Years",</p>
            <p>&nbsp; skills: ["Angular", "React"],</p>
            <p>&nbsp; passion: "Development"</p>
            <p>{'}'};</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <div className="section-title">
          <p>01 / ABOUT ME</p>
          <h2>Who I Am</h2>
        </div>

        <div className="about-content">
          <h3>
            Creating meaningful digital experiences through
            frontend development.
          </h3>

          <p>
            I am a frontend developer with around four years of
            professional experience in developing web applications.
            My primary expertise is Angular, JavaScript and TypeScript.
          </p>

          <p>
            I enjoy building reusable components, integrating REST APIs,
            debugging production issues and creating responsive
            user interfaces. I am currently strengthening my React skills
            and exploring modern frontend architecture.
          </p>

          <div className="about-stats">
            <div>
              <h3>4+</h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>10+</h3>
              <p>Technologies</p>
            </div>

            <div>
              <h3>∞</h3>
              <p>Learning Mindset</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <div className="section-title">
          <p>02 / MY TOOLKIT</p>
          <h2>Technical Skills</h2>
        </div>

        <p className="section-description">
          Technologies and tools I work with.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span>0{index + 1}</span>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <div className="section-title">
          <p>03 / MY WORK</p>
          <h2>Featured Projects</h2>
        </div>

        <p className="section-description">
          A selection of applications and projects I have worked on.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-number">
                PROJECT 0{index + 1}
              </div>

              <p className="project-category">{project.category}</p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-stack">
                {project.technologies.map(tech => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section experience">
        <div className="section-title">
          <p>04 / MY JOURNEY</p>
          <h2>Experience</h2>
        </div>

        <div className="experience-card">
          <p className="project-category">PROFESSIONAL EXPERIENCE</p>

          <h3>Frontend Developer</h3>

          <p className="experience-duration">
            4 Years of Experience
          </p>

          <p>
            Developing and maintaining frontend applications using
            Angular, JavaScript, TypeScript, HTML and CSS.
            Working on reusable components, REST API integration,
            application debugging and responsive UI development.
          </p>

          <p className="edit-note">
            Add your actual company name, dates and achievements here.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <p>05 / GET IN TOUCH</p>

        <h2>
          Let's build something
          <br />
          <span>great together.</span>
        </h2>

        <p>
          Interested in working together or discussing an opportunity?
          Feel free to reach out.
        </p>

        <a
          href="mailto:your.email@example.com"
          className="btn primary"
        >
          Send Email ↗
        </a>

        <div className="contact-socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>Ranjith<span>.</span></h3>
        <p>Designed and developed with React.</p>
        <p>© {new Date().getFullYear()} Ranjith Kumar Kankati</p>
      </footer>

    </div>
  );
}

export default App;

