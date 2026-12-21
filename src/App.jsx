
import React, { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X,
  Download, Code2, Bug, Database, Smartphone, Workflow, Award, Briefcase,
  ExternalLink, CheckCircle2
} from "lucide-react";

const skills = [
  {
    title: "Manual Testing",
    icon: Bug,
    items: [
      "Functional Testing", "Regression Testing", "Smoke & Sanity",
      "Integration & System", "UAT", "Cross-browser",
      "Web & Mobile", "Performance Testing", "Security Testing"
    ]
  },
  {
    title: "Test Automation",
    icon: Code2,
    items: [
      "Selenium WebDriver", "C#", ".NET", "NUnit", "Reqnroll",
      "Page Object Model", "Java", "Cucumber", "Gherkin",
      "BDD", "Appium"
    ]
  },
  {
    title: "API & Database",
    icon: Database,
    items: [
      "Postman", "REST API", "HTTP Methods", "JSON",
      "Authorization", "SQL", "MySQL", "SQL Server",
      "HeidiSQL", "CRUD", "Data Integrity"
    ]
  },
  {
    title: "CI/CD & Tools",
    icon: Workflow,
    items: [
      "Jenkins", "Jenkinsfile", "CI/CD Pipelines",
      "Allure Reports", "Extent Reports", "Git", "GitHub",
      "Docker", "Asana", "Apache JMeter", "Microsoft Excel",
      "Visual Studio", "VS Code", "IntelliJ IDEA", "Android Studio"
    ]
  }
];

const projects = [
  {
    n: "01",
    title: "Human Resource Management System",
    type: "Web & Mobile HRMS",
    desc: "Tested employee lifecycle, attendance, leave, payroll, payslip generation, reimbursements, document management, reporting, and statutory workflows.",
    tags: ["Selenium", "C#", "NUnit", "Reqnroll", "Jenkins", "SQL"],
    icon: Briefcase
  },
  {
    n: "02",
    title: "Orna Health",
    type: "AI-powered ornamental fish health analysis",
    desc: "Evaluated image uploads, prompt handling, Google Gemini API integration, AI-generated responses, user workflows, and regression behaviour.",
    tags: ["AI API Testing", "Mobile Testing", "API Testing"],
    icon: CheckCircle2,
    award: "First Place — IIIT Bangalore Project Expo"
  },
  {
    n: "03",
    title: "Rider Tracking",
    type: "Community-based motorcycle riding application",
    desc: "Assessed group ride creation, joining, GPS tracking, rider status, and emergency or breakdown assistance.",
    tags: ["Appium", "Postman", "Mobile Testing"],
    icon: Smartphone
  },
  {
    n: "04",
    title: "Chataak",
    type: "Retail application",
    desc: "Tested retail workflows, product information, navigation, and shopping-related functionality.",
    tags: ["Selenium", "Java", "Cucumber", "SQL", "JMeter"],
    icon: Code2
  },
  {
    n: "05",
    title: "SharePoint Material Management",
    type: "SharePoint-based material management application",
    desc: "Evaluated material workflows, document uploads and downloads, SharePoint integration, and role-based access permissions.",
    tags: ["Selenium", "Java", "Postman", "SQL"],
    icon: Database
  }
];

const experience = [
  {
    role: "Software Test Engineer",
    company: "Aspire Software Consultancy",
    date: "Apr 2026 — Present",
    project: "Human Resource Management System (HRMS)",
    points: [
      "Execute functional, regression, smoke, sanity, integration, system, and UAT scenarios across web and mobile HRMS applications.",
      "Design and maintain test scenarios from business requirements, acceptance criteria, workflows, and role-based permission specifications.",
      "Validate employee management, ESS, leave, attendance, payroll, payslips, reimbursements, document centre, letters, reports, and statutory workflows.",
      "Develop UI automation scenarios using Selenium WebDriver, C#, .NET, NUnit, Reqnroll, and Page Object Model.",
      "Configure Jenkins test-tag and environment selection, with Allure reporting and failure-step screenshots.",
      "Use SQL and HeidiSQL to reconcile employee records and verify payroll-related calculations."
    ]
  },
  {
    role: "Associate Technology Level 1",
    company: "LimitScale Private Limited",
    date: "Sep 2024 — Apr 2026",
    points: [
      "Performed manual QA for web and mobile applications, including functional, regression, smoke, sanity, integration, and cross-browser testing.",
      "Built web automation scenarios using Selenium WebDriver, Java, Cucumber, Gherkin, and BDD practices.",
      "Evaluated mobile workflows and automated selected scenarios using Appium.",
      "Tested REST APIs with Postman and cross-checked application records using SQL.",
      "Contributed to Orna Health, Rider Tracking, Chataak, and SharePoint Material Management project areas."
    ]
  }
];

const checks = [
  ["Functional & regression testing", "Web + Mobile"],
  ["UI automation", "Selenium · C# · Java"],
  ["API validation", "Postman · REST"],
  ["Database verification", "SQL · MySQL"],
  ["CI/CD execution", "Jenkins · Allure"]
];

const stats = [
  ["2+", "years in software QA"],
  ["5", "project areas tested"],
  ["3", "layers: UI, API, database"],
  ["1st", "place, IIIT-B Project Expo (Orna Health)"]
];

const filters = [
  "All", "Selenium", "Postman", "SQL", "Mobile Testing"
];

function TestRunner() {
  const [run, setRun] = useState(0);

  return (
    <div className="runner">
      <div className="runner-head">
        <strong>srinivas.feature</strong>
        <button onClick={() => setRun(run + 1)}>Run again</button>
      </div>

      <p className="scenario">
        Scenario: Hire a tester who covers the release
      </p>

      <ul key={run}>
        {checks.map(([name, tool], i) => (
          <li
            key={name}
            style={{ animationDelay: `${.4 + i * .45}s` }}
          >
            <CheckCircle2 size={18} />
            <span>
              {name}
              <small>{tool}</small>
            </span>
          </li>
        ))}
      </ul>

      <div className="verdict" key={"v" + run}>
        5 of 5 passed. Ready to interview.
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, intro }) {
  return (
    <div className="section-title">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");

  const shown = projects.filter(
    p => filter === "All" || p.tags.includes(filter)
  );

  const nav = [
    "About", "Skills", "Experience", "Projects", "Contact"
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">

      {/* HEADER */}
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          SG<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a
            className="nav-cta"
            href="/SrinivasG_QA_Resume.pdf"
            download
          >
            Resume <Download size={15} />
          </a>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">

          <div className="hero-copy">
            <div className="availability">
              <span className="pulse"></span>
              SOFTWARE QUALITY ASSURANCE
            </div>

            <h1>Srinivas G</h1>
            <img className="profile-photo" src="/photo.jpeg" alt="Srinivas G" />

            <h2>
              Software Test Engineer <em>—</em>
              <br className="desktop-break" />
              Manual Testing & Test Automation
            </h2>

            <p className="hero-description">
              I find the bugs before your users do, with manual testing,
              Selenium automation, API checks and SQL validation.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                className="button button-ghost"
                href="/SrinivasG_QA_Resume.pdf"
                download
              >
                Download CV <Download size={16} />
              </a>
            </div>

            <div className="hero-meta">
              <span><MapPin size={15} /> Bengaluru, India</span>
              <span><Mail size={15} /> srinivasg457@gmail.com</span>
            </div>
          </div>

          <TestRunner />

        </section>

        {/* STATISTICS */}
        <div className="section-wrap stats">
          {stats.map(([n, l]) => (
            <div key={l}>
              <strong>{n}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>

        {/* ABOUT */}
        <section
          className="section-wrap section-block"
          id="about"
        >
          <SectionTitle
            eyebrow="01 / ABOUT ME"
            title="Quality is built into every detail."
            intro="A little about my approach to software quality and the work I enjoy."
          />

          <div className="about-grid">
            <div className="about-main">
              <p className="lead">
                I'm a Software Test Engineer with experience testing web
                and mobile applications across HRMS, retail, material
                management, rider tracking, and AI-powered solutions.
              </p>

              <p>
                My work spans manual testing and UI automation, supported
                by API testing and database validation. I enjoy
                understanding how a feature should behave, finding the
                gaps, and communicating clear evidence that helps teams
                ship with confidence.
              </p>

              <p>
                I have hands-on experience with role-based access control,
                client-specific configurations, payroll verification,
                defect lifecycle management, and CI/CD test execution.
              </p>
            </div>

            <div className="about-facts">
              <div>
                <strong>Manual + Automation</strong>
                <span>End-to-end QA practices</span>
              </div>

              <div>
                <strong>Web + Mobile</strong>
                <span>Multi-platform testing</span>
              </div>

              <div>
                <strong>Quality Mindset</strong>
                <span>Evidence-led defect reporting</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          className="section-wrap section-block"
          id="skills"
        >
          <SectionTitle
            eyebrow="02 / TECHNICAL SKILLS"
            title="Tools I work with."
            intro="A practical toolkit across testing, automation, APIs, databases, and delivery."
          />

          <div className="skills-grid">
            {skills.map(group => {
              const Icon = group.icon;

              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-heading">
                    <span className="skill-icon">
                      <Icon size={19} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>

                  <div className="tags">
                    {group.items.map(item => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="qa-strip">
            <span>QUALITY ASSURANCE</span>
            <div>Test case design</div>
            <div>Defect lifecycle</div>
            <div>Root cause analysis</div>
            <div>Retesting</div>
            <div>Release readiness</div>
            <div>QA sign-off</div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          className="section-wrap section-block"
          id="experience"
        >
          <SectionTitle
            eyebrow="03 / EXPERIENCE"
            title="Where I've made an impact."
            intro="Professional experience in software quality assurance and test automation."
          />

          <div className="timeline">
            {experience.map((job, i) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-marker">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="timeline-content">
                  <div className="job-top">
                    <div>
                      <h3>{job.role}</h3>
                      <h4>{job.company}</h4>
                    </div>

                    <span className="date-pill">{job.date}</span>
                  </div>

                  {job.project && (
                    <p className="project-line">
                      Project: {job.project}
                    </p>
                  )}

                  <ul>
                    {job.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section
          className="section-wrap section-block"
          id="projects"
        >
          <SectionTitle
            eyebrow="04 / SELECTED PROJECTS"
            title="A closer look at my work."
            intro="Project areas where I've contributed through testing, validation, and automation."
          />

          <div className="filters">
            {filters.map(f => (
              <button
                key={f}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {shown.map(project => {
              const Icon = project.icon;

              return (
                <article className="project-card" key={project.n}>
                  <div className="project-top">
                    <span className="project-number">
                      {project.n}
                    </span>

                    <span className="project-icon">
                      <Icon size={20} />
                    </span>
                  </div>

                  <p className="project-type">{project.type}</p>

                  <h3>{project.title}</h3>

                  <p className="project-desc">{project.desc}</p>

                  {project.award && (
                    <div className="award-line">
                      <Award size={15} />
                      {project.award}
                    </div>
                  )}

                  <div className="tags">
                    {project.tags.map(tag => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* EDUCATION */}
        <section
          className="section-wrap section-block education-block"
        >
          <SectionTitle
            eyebrow="05 / EDUCATION & MORE"
            title="The foundations."
          />

          <div className="education-grid">
            <article className="education-card">
              <span className="eyebrow">2014 — 2019</span>
              <h3>Bachelor of Engineering / Technology</h3>
              <p>T. John Institute of Technology · Bengaluru</p>
              <span className="education-score">68.3%</span>
            </article>

            <article className="education-card">
              <span className="eyebrow">2014</span>
              <h3>2nd PUC — PCMB</h3>
              <p>Jain Deemed-to-be University – School of Sciences</p>
              <span className="education-score">71%</span>
            </article>

            <article className="education-card">
              <span className="eyebrow">2012</span>
              <h3>SSLC — 10th Standard</h3>
              <p>St. Francis De Sales High School</p>
              <span className="education-score">83%</span>
            </article>
          </div>

          <div className="extra-row">
            <div>
              <span className="eyebrow">LANGUAGES</span>
              <p>English <b>·</b> Kannada <b>·</b> Hindi</p>
            </div>

            <div>
              <span className="eyebrow">PROFESSIONAL STRENGTHS</span>
              <p>
                Analytical thinking · Attention to detail · Test planning
                · Collaboration · Clear documentation
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">

            <span className="eyebrow">06 / GET IN TOUCH</span>

            <h2>
              Let's make software
              <br />
              <span>work better.</span>
            </h2>

            <p>
              Have a QA opportunity or a project you'd like to discuss?
              I'd be happy to connect.
            </p>

            <a
              className="button button-primary"
              href="mailto:srinivasg457@gmail.com"
            >
              Send me an email <ArrowUpRight size={17} />
            </a>

            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/srinivas-g-b184a7372"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} />
                LinkedIn
                <ExternalLink size={13} />
              </a>

              <a
                href="https://github.com/Srinivasg457"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} />
                GitHub
                <ExternalLink size={13} />
              </a>

              <a href="mailto:srinivasg457@gmail.com">
                <Mail size={17} />
                Email
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="brand" href="#home">
          SG<span>.</span>
        </a>

        <span>Designed to showcase my QA journey.</span>

        <span>© {new Date().getFullYear()} Srinivas G</span>
      </footer>

    </div>
  );
}

export default App;
