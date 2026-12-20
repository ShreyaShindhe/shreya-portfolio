
import './App.css';
import profilePic from "./assets/profile.jpg.png";
function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Shreya<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section className="hero" id="home">
        <div className="hero-content">

          <p className="welcome">
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Shreya Shindhe</span>
          </h1>

          <h2>
            Java Developer | Aspiring Full Stack Developer
          </h2>

          <p className="intro">
            I am Shreya Shindhe, a Computer Science Diploma
            holder and currently pursuing Bachelor of Computer
            Applications (BCA).

            I have professional experience in In-Process Quality
            Control at Wistron Infocomm Manufacturing India Pvt.
            Ltd. and recruitment operations at J3SK Software
            Services Pvt. Ltd.

            I have also completed a Full Stack Development
            internship at Workflow Software, where I gained
            practical exposure to Java, JSP, HTML, CSS and
            database technologies.

            I am passionate about Java development, backend
            programming and building useful software
            applications. I am continuously improving my
            technical skills and looking for opportunities
            to grow as a software developer.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <p className="location">
            📍 Sankeshwar, Karnataka, India
          </p>

        </div>

        {/* Profile Card */}
        <div className="hero-card">
          <div className="profile-circle">
  <img src={profilePic} alt="Shreya Shindhe" />
</div>

          <h3>Shreya Shindhe</h3>
          <p>BCA Student</p>
          <p>Java & Full Stack Development</p>

          <div className="availability">
            Open to Internship Opportunities
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about">

        <p className="section-label">
          INTRODUCTION
        </p>

        <h2>About Me</h2>

        <p className="section-description">
          I am currently pursuing a Bachelor of Computer
          Applications (BCA) at SDVS BCA College, Sankeshwar,
          affiliated with Rani Channamma University, Belagavi.
          I have completed a Diploma in Computer Science
          and Engineering.
        </p>

        <p className="section-description">
          I have knowledge of Java, object-oriented
          programming, SQL and web technologies. I am
          interested in backend development and full stack
          application development. I enjoy learning new
          technologies and improving my problem-solving skills.
        </p>

      </section>

      {/* Education */}
      <section className="section" id="education">

        <p className="section-label">
          MY QUALIFICATION
        </p>

        <h2>Education</h2>

        <div className="timeline">

          <div className="timeline-card">
            <span className="timeline-date">
              Currently Pursuing
            </span>

            <h3>
              Bachelor of Computer Applications (BCA)
            </h3>

            <h4>SDVS BCA College, Sankeshwar</h4>

            <p>
              Rani Channamma University, Belagavi
            </p>

            <p>
              Currently studying in 5th semester.
            </p>
          </div>

          <div className="timeline-card">
            <span className="timeline-date">
              Completed – 2023
            </span>

            <h3>Diploma in Computer Science</h3>

            <h4>BT Patil & Sons Polytechnic</h4>

            <p>Stavanidhi, Karnataka</p>
          </div>

        </div>
      </section>

      {/* Experience */}
      <section className="section" id="experience">

        <p className="section-label">
          MY PROFESSIONAL JOURNEY
        </p>

        <h2>Experience & Internship</h2>

        <div className="experience-card">
          <span className="timeline-date">
            05 Jan 2023 – 30 Jun 2023
          </span>

          <h3>Full Stack Developer Intern</h3>

          <h4>Workflow Software</h4>

          <p>
            Gained practical exposure to full stack web
            development and worked on a live project using
            HTML, CSS, JSP, Java, JDBC and ODBC.
          </p>
        </div>

        <div className="experience-card">
          <span className="timeline-date">
            17 Jul 2023 – 28 Oct 2023
          </span>

          <h3>
            IPQC – In-Process Quality Control
          </h3>

          <h4>
            Wistron Infocomm Manufacturing India Pvt. Ltd.
          </h4>

          <p>Bangalore, Karnataka</p>

          <p>
            Responsible for inspecting and monitoring product
            quality during different stages of manufacturing.
            Helped identify defects and quality issues during
            production processes.
          </p>
        </div>

        <div className="experience-card">
          <span className="timeline-date">
            10 Dec 2023 – 29 Apr 2024
          </span>

          <h3>Hiring Recruiter</h3>

          <h4>
            J3SK Software Services Private Limited
          </h4>

          <p>Belagavi, Karnataka</p>

          <p>
            Worked on candidate sourcing, job postings,
            applicant screening, interview coordination
            and recruitment activities.
          </p>
        </div>

      </section>

      {/* Skills */}
      <section className="section" id="skills">

        <p className="section-label">
          MY TECHNICAL TOOLKIT
        </p>

        <h2>Technical Skills</h2>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Programming</h3>
            <p>Java · Python · C# · R</p>
          </div>

          <div className="skill-card">
            <h3>Web Development</h3>
            <p>HTML · CSS · JavaScript · React</p>
          </div>

          <div className="skill-card">
            <h3>Backend</h3>
            <p>Node.js · Express.js · Java</p>
          </div>

          <div className="skill-card">
            <h3>Database</h3>
            <p>MySQL · MongoDB · SQL</p>
          </div>

        </div>
      </section>

      {/* Projects */}
      <section className="section" id="projects">

        <p className="section-label">
          WHAT I HAVE BUILT
        </p>

        <h2>My Projects</h2>

        <div className="projects-grid">

          <div className="project-card">
            <span className="project-number">01</span>

            <h3>AcademyPro</h3>

           <p>
  A Java-based web application for managing academy activities,
  including student and admin features. Currently under development.
</p>
<span className="project-status">In Progress</span>

            <div className="tech-tags">
              <span>Java</span>
              <span>JSP</span>
              <span>Servlets</span>
              <span>MySQL</span>
            </div>
          </div>

          <div className="project-card">
            <span className="project-number">02</span>

            <h3>AutoAttend</h3>

            <p>
  A MERN-stack attendance management system using Bluetooth
  authorization for student attendance. Currently under development.
</p>
<span className="project-status">In Progress</span>
            <div className="tech-tags">
              <span>React</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
            </div>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section className="section contact-section" id="contact">

        <p className="section-label">
          GET IN TOUCH
        </p>

        <h2>Let's Connect</h2>

        <p className="section-description">
          I am interested in Java Developer and Full Stack
          Development internship opportunities. Feel free
          to contact me.
        </p>

        <div className="contact-buttons">

          <a
            className="primary-btn"
            href="mailto:shreyashindhe0@gmail.com"
          >
            Send Me an Email
          </a>

          <a
            className="secondary-btn"
            href="https://github.com/ShreyaShindhe"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit My GitHub Profile ↗
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 Shreya Shindhe. All Rights Reserved.
        </p>

        <p>
          Designed & Developed by Shreya
        </p>
      </footer>

    </div>
  );
}

export default App;
