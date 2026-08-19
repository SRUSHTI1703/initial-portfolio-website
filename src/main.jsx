import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import "./styles.css";

/* =========================================================
   PERSONAL DATA
========================================================= */

const EMAIL = "srushtiparida@gmail.com";
const GITHUB = "https://github.com/SRUSHTI1703";
const LINKEDIN = "https://www.linkedin.com/in/ssp1704";
const PHONE = "8455950423";

/* =========================================================
   SKILLS
========================================================= */

const skills = {
  Frontend: ["React", "JavaScript", "HTML", "CSS", "Bootstrap"],
  Backend: ["Node.js", "Express.js", "REST APIs", "Socket.io"],
  Database: ["MongoDB", "MySQL"],
  Tools: ["Git", "GitHub", "Postman", "Vercel"],
  Programming: ["Java", "JavaScript", "Python"],
};

/* =========================================================
   ONLY YOUR FOUR PROJECTS
========================================================= */

const projects = [
  {
    id: "sacms",
    number: "01",
    name: "SACMS",
    title: "Smart Audit & Compliance Management System",
    description:
      "A full-stack audit and compliance management platform designed to organize audit workflows, compliance activities and operational tracking.",
    technologies: ["React", "Node.js", "Express.js"],
    language: "JavaScript",
    url: GITHUB,
    accent: "cyan",
  },

  {
    id: "invoice",
    number: "02",
    name: "Invoice Management System",
    title: "Invoice Management System",
    description:
      "A full-stack invoice dashboard with customer CRUD, invoice management, payment tracking and collection insights.",
    technologies: ["Node.js", "Express.js", "MySQL"],
    language: "JavaScript",
    url: "https://github.com/SRUSHTI1703/INVOICE-MANAGEMENT-SYSTEM",
    accent: "purple",
  },

  {
    id: "weather",
    number: "03",
    name: "Weather Forecast App",
    title: "Weather Forecast Application",
    description:
      "A weather application that fetches real-time weather information and forecast data through a weather API.",
    technologies: ["JavaScript", "Weather API", "CSS"],
    language: "JavaScript",
    url: GITHUB,
    accent: "pink",
  },

  {
    id: "chat",
    number: "04",
    name: "Real-Time Chat App",
    title: "Real-Time Chat Application",
    description:
      "A real-time messaging application built around event-driven communication using Socket.io and Node.js.",
    technologies: ["Socket.io", "Node.js", "Express.js"],
    language: "JavaScript",
    url: GITHUB,
    accent: "blue",
  },
];

/* =========================================================
   SIMPLE ICON SYSTEM
   No lucide-react dependency
========================================================= */

const Icon = ({ children, className = "" }) => (
  <span className={`icon ${className}`} aria-hidden="true">
    {children}
  </span>
);

const icons = {
  arrow: "↗",
  mail: "✉",
  external: "↗",
  code: "</>",
  database: "◈",
  server: "▣",
  tools: "⚙",
  send: "→",
  menu: "☰",
  close: "×",
  sparkle: "✦",
  graduation: "⌁",
};

/* =========================================================
   APP
========================================================= */

function App() {
  const reduce = useReducedMotion();

  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);
  const [typed, setTyped] = useState("");

  /* =======================================================
     TERMINAL TYPING
  ======================================================= */

  useEffect(() => {
    const text = `const developer = {
  name: "Srushti Swaroop Parida",
  role: "Software Developer",
  status: "Building..."
};`;

    let index = 0;

    const interval = setInterval(() => {
      setTyped(text.slice(0, index));
      index++;

      if (index > text.length) {
        clearInterval(interval);
      }
    }, 22);

    return () => clearInterval(interval);
  }, []);

  /* =======================================================
     ACTIVE NAVIGATION
  ======================================================= */

  useEffect(() => {
    const sections = [...document.querySelectorAll("section[id]")];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )[0];

        if (visible) {
          setActive(visible.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  /* =======================================================
     NAVIGATION
  ======================================================= */

  const go = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });

    setMenu(false);
  };

  /* =======================================================
     MOTION
  ======================================================= */

  const motionProps = reduce
    ? {}
    : {
        initial: {
          opacity: 0,
          y: 24,
        },
        whileInView: {
          opacity: 1,
          y: 0,
        },
        viewport: {
          once: true,
          amount: 0.15,
        },
        transition: {
          duration: 0.65,
          ease: "easeOut",
        },
      };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="app">
      {/* BACKGROUND */}

      <div className="aurora a1" />
      <div className="aurora a2" />
      <div className="aurora a3" />
      <div className="grid-bg" />
      <div className="grain" />

      {/* ===================================================
          NAVBAR
      =================================================== */}

      <nav className="nav">
        <div className="nav-inner">
          <button
            className="brand"
            onClick={() => go("home")}
          >
            SSP<span>.</span>
          </button>

          <div className="desktop-links">
            {[
              "home",
              "about",
              "education",
              "skills",
              "projects",
              "contact",
            ].map((item) => (
              <button
                key={item}
                className={
                  active === item ? "active" : ""
                }
                onClick={() => go(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="nav-status">
            <i />
            OPEN TO OPPORTUNITIES
          </div>

          <button
            className="menu-btn"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
          >
            <Icon>
              {menu ? icons.close : icons.menu}
            </Icon>
          </button>
        </div>

        {menu && (
          <div className="mobile-links">
            {[
              "home",
              "about",
              "education",
              "skills",
              "projects",
              "contact",
            ].map((item) => (
              <button
                key={item}
                onClick={() => go(item)}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main>
        {/* =================================================
            HERO
        ================================================= */}

        <section
          id="home"
          className="hero section"
        >
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="kicker">
              HI, I'M <b>SRUSHTI.</b>
            </p>

            <h1>
              Srushti
              <br />
              <em>Swaroop Parida</em>
            </h1>

            <p className="hero-role">
              FINAL-YEAR B.TECH · COMPUTER SCIENCE
              ENGINEERING
            </p>

            <p className="hero-text">
              I build modern web applications, explore
              scalable backend systems, and continuously
              turn ideas into working software.
            </p>

            <div className="hero-actions">
              <button
                className="primary"
                onClick={() => go("projects")}
              >
                VIEW MY WORK
                <Icon>{icons.arrow}</Icon>
              </button>

              <button
                className="secondary"
                onClick={() => go("contact")}
              >
                CONTACT ME
                <Icon>{icons.mail}</Icon>
              </button>
            </div>
          </div>

          {/* TERMINAL */}

          <motion.div
            className="terminal-wrap"
            animate={
              reduce
                ? {}
                : {
                    y: [0, -10, 0],
                    rotate: [0, 0.4, 0],
                  }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="terminal-glow" />

            <div className="terminal">
              <div className="terminal-top">
                <div className="dots">
                  <i />
                  <i />
                  <i />
                </div>

                <span>
                  srushti@developer:~
                </span>

                <span>●</span>
              </div>

              <div className="code">
                <pre>
                  {typed}
                  <span className="cursor">▌</span>
                </pre>
              </div>

              <div className="terminal-footer">
                <span>
                  ● SYSTEM: ONLINE
                </span>

                <span>INDIA · IST</span>
              </div>
            </div>

            <div className="orbit">
              <b>CODE</b>
              <b>BUILD</b>
              <b>LEARN</b>
              <b>SHIP</b>
              <span />
            </div>
          </motion.div>
        </section>

        {/* =================================================
            ABOUT
        ================================================= */}

        <section
          id="about"
          className="section"
        >
          <motion.div
            {...motionProps}
            className="section-head"
          >
            <span>01 / ABOUT</span>

            <h2>
              More than a learner.
              <br />
              <em>A builder in progress.</em>
            </h2>
          </motion.div>

          <div className="about-grid">
            <motion.p
              {...motionProps}
              className="about-copy"
            >
              I am Srushti Swaroop Parida, a final-year
              B.Tech Computer Science Engineering student
              at the Institute of Technical Education and
              Research. I am interested in software
              development and building practical
              applications that combine clean interfaces
              with strong technical foundations.
            </motion.p>

            <div className="stats">
              {[
                ["FINAL YEAR", "B.Tech CSE"],
                ["CGPA", "7.11"],
                ["FOCUS", "Software Development"],
                ["LOCATION", "India"],
              ].map(([label, value], index) => (
                <motion.div
                  {...motionProps}
                  transition={{
                    delay: index * 0.08,
                  }}
                  className="stat"
                  key={label}
                >
                  <small>{label}</small>
                  <strong>{value}</strong>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            NEW EDUCATION SECTION
        ================================================= */}

        <section
  id="education"
  className="section education-section"
>
  <motion.div
    {...motionProps}
    className="education-heading"
  >
    <div className="section-index">
      02 / EDUCATION
    </div>

    <h2>
      Academic
      <br />
      <span>trajectory.</span>
    </h2>

    <p>
      From school foundations to engineering,
      every stage has shaped the way I approach
      problems, technology and software development.
    </p>

    <div className="education-mini-stats">
      <div>
        <strong>3</strong>
        <span>ACADEMIC<br />MILESTONES</span>
      </div>

      <div>
        <strong>7.11</strong>
        <span>CURRENT<br />CGPA</span>
      </div>
    </div>
  </motion.div>

  <div className="academic-journey">

    {/* CONNECTING RAIL */}

    <div className="academic-rail">
      <span className="rail-line" />
      <span className="rail-glow" />
    </div>

    {/* BTECH */}

    <motion.article
      {...motionProps}
      className="academic-card btech-card"
    >
      <div className="academic-card-header">
        <div className="academic-index">
          01
        </div>

        <div className="academic-current">
          <span />
          CURRENT
        </div>
      </div>

      <div className="academic-degree-icon">
        <div className="cap">
          <span />
        </div>
        <div className="cap-line" />
      </div>

      <div className="academic-label">
        BACHELOR'S DEGREE
      </div>

      <h3>
        Computer Science
        <br />
        Engineering
      </h3>

      <p className="academic-institution">
        Institute of Technical Education
        and Research
      </p>

      <div className="academic-period">
        <span>2023</span>
        <i />
        <span>PRESENT</span>
      </div>

      <div className="academic-metric-main">
        <div>
          <small>
            CGPA · THROUGH 6TH SEMESTER
          </small>

          <strong>
            7.11
            <span>/10</span>
          </strong>
        </div>

        <div className="cgpa-orbit">
          <div className="cgpa-inner">
            <b>7.11</b>
            <span>CGPA</span>
          </div>
        </div>
      </div>

      <div className="academic-progress">
        <div className="progress-label">
          <span>ACADEMIC PROGRESS</span>
          <span>6 / 8 SEMESTERS</span>
        </div>

        <div className="progress-track">
          <span />
        </div>
      </div>
    </motion.article>

    {/* CLASS XII */}

    <motion.article
      {...motionProps}
      transition={{ delay: 0.12 }}
      className="academic-card school-card class-xii"
    >
      <div className="academic-card-header">
        <div className="academic-index">
          02
        </div>

        <div className="academic-type">
          HIGHER SECONDARY
        </div>
      </div>

      <div className="school-icon">
        XII
      </div>

      <div className="academic-label">
        CLASS XII
      </div>

      <h3>
        Delhi Public School
      </h3>

      <p className="academic-institution">
        Rourkela
      </p>

      <div className="percentage-display">
        <div
          className="percentage-ring"
          style={{
            "--percentage": "70.6%"
          }}
        >
          <div>
            <strong>70.6</strong>
            <span>%</span>
          </div>
        </div>

        <div className="percentage-copy">
          <span>FINAL SCORE</span>
          <b>70.6%</b>
          <small>Science Stream</small>
        </div>
      </div>

      <div className="school-footer">
        <span>ACADEMIC MILESTONE</span>
        <span>02</span>
      </div>
    </motion.article>

    {/* CLASS X */}

    <motion.article
      {...motionProps}
      transition={{ delay: 0.24 }}
      className="academic-card school-card class-x"
    >
      <div className="academic-card-header">
        <div className="academic-index">
          03
        </div>

        <div className="academic-type">
          SECONDARY SCHOOL
        </div>
      </div>

      <div className="school-icon">
        X
      </div>

      <div className="academic-label">
        CLASS X
      </div>

      <h3>
        Delhi Public School
      </h3>

      <p className="academic-institution">
        Rourkela
      </p>

      <div className="percentage-display">
        <div
          className="percentage-ring"
          style={{
            "--percentage": "86.83%"
          }}
        >
          <div>
            <strong>86.83</strong>
            <span>%</span>
          </div>
        </div>

        <div className="percentage-copy">
          <span>FINAL SCORE</span>
          <b>86.83%</b>
          <small>Secondary Education</small>
        </div>
      </div>

      <div className="school-footer">
        <span>ACADEMIC MILESTONE</span>
        <span>03</span>
      </div>
    </motion.article>

  </div>
</section>

        {/* =================================================
            SKILLS
        ================================================= */}

        <section
          id="skills"
          className="section"
        >
          <motion.div
            {...motionProps}
            className="section-head"
          >
            <span>03 / SKILLS</span>

            <h2>
              Tools I use
              <br />
              <em>to make things real.</em>
            </h2>
          </motion.div>

          <div className="skills-grid">
            {Object.entries(skills).map(
              ([category, items], index) => {
                const categoryIcon =
                  index === 0
                    ? icons.code
                    : index === 1
                    ? icons.server
                    : index === 2
                    ? icons.database
                    : icons.tools;

                return (
                  <motion.div
                    {...motionProps}
                    transition={{
                      delay: index * 0.06,
                    }}
                    className="skill-group"
                    key={category}
                  >
                    <div className="skill-title">
                      <Icon>
                        {categoryIcon}
                      </Icon>

                      <span>{category}</span>
                    </div>

                    <div className="chips">
                      {items.map((skill) => (
                        <span
                          className="chip"
                          key={skill}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              }
            )}
          </div>
        </section>

        {/* =================================================
            PROJECTS — EXACTLY FOUR
        ================================================= */}

        <section
          id="projects"
          className="section projects"
        >
          <motion.div
            {...motionProps}
            className="section-head project-head"
          >
            <div>
              <span>
                04 / SELECTED PROJECTS
              </span>

              <h2>
                BUILDING, BREAKING,
                <br />
                <em>LEARNING.</em>
              </h2>
            </div>

            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="repo-link"
            >
              VIEW ALL ON GITHUB
              <Icon>{icons.arrow}</Icon>
            </a>
          </motion.div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article
                {...motionProps}
                transition={{
                  delay: index * 0.08,
                }}
                className={`project-card project-${project.accent}`}
                key={project.id}
              >
                <div className="project-art">
                  <span>
                    {project.number}
                  </span>

                  <div className="project-art-icon">
                    {icons.code}
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-meta">
                    <span>
                      {project.language}
                    </span>

                    <span>
                      PROJECT {project.number}
                    </span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className="project-title">
                    {project.title}
                  </p>

                  <p>
                    {project.description}
                  </p>

                  <div className="tags">
                    {project.technologies.map(
                      (technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      )
                    )}
                  </div>

                  <div className="project-bottom">
                    <span>
                      {project.name ===
                      "Real-Time Chat App"
                        ? "REAL-TIME"
                        : "FULL-STACK"}
                    </span>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on GitHub
                      <Icon>
                        {icons.arrow}
                      </Icon>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* =================================================
            CURRENT FOCUS
        ================================================= */}

        <section
          id="focus"
          className="section focus"
        >
          <motion.div
            {...motionProps}
            className="focus-panel"
          >
            <div>
              <span>
                05 / CURRENT FOCUS
              </span>

              <h2>
                Still learning.
                <br />
                <em>Already building.</em>
              </h2>
            </div>

            <div className="marquee">
              {[
                "Full-Stack Web Development",
                "React",
                "Backend Development",
                "Java",
                "Problem Solving",
                "Production-Oriented Projects",
              ].map((item) => (
                <span key={item}>
                  {item} <b>✦</b>
                </span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* =================================================
            CURRENTLY BUILDING
        ================================================= */}

        <section className="section building">
          <motion.div
            {...motionProps}
            className="building-card"
          >
            <div className="terminal-label">
              <Icon>{icons.sparkle}</Icon>
              CURRENTLY BUILDING
            </div>

            <div className="status-cols">
              <div>
                <small>STATUS</small>

                <p>● Learning</p>
                <p>● Building</p>
                <p>● Improving</p>
              </div>

              <div>
                <small>FOCUS</small>

                <h3>
                  Full-Stack Development
                </h3>
              </div>

              <div>
                <small>MISSION</small>

                <h3>
                  Become a production-ready
                  software developer.
                </h3>
              </div>

              <div>
                <small>NEXT</small>

                <h3>
                  More projects → more systems
                  → better engineering
                </h3>
              </div>
            </div>
          </motion.div>
        </section>

        {/* =================================================
            CONTACT
        ================================================= */}

        <section
          id="contact"
          className="section contact"
        >
          <motion.div
            {...motionProps}
            className="contact-copy"
          >
            <span>
              06 / LET'S CONNECT
            </span>

            <h2>
              Have an opportunity,
              <br />
              <em>project, or idea?</em>
            </h2>

            <p>Let's talk.</p>

            <div className="contact-links">
              <a href={`tel:${PHONE}`}>
                <span>PHONE</span>
                {PHONE}
              </a>

              <a href={`mailto:${EMAIL}`}>
                <span>EMAIL</span>
                {EMAIL}
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
              >
                <span>LINKEDIN</span>
                /in/ssp1704
                <Icon>
                  {icons.external}
                </Icon>
              </a>

              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
              >
                <span>GITHUB</span>
                github.com/SRUSHTI1703
                <Icon>
                  {icons.external}
                </Icon>
              </a>
            </div>
          </motion.div>

          <motion.form
            {...motionProps}
            className="contact-form"
            onSubmit={(event) => {
              event.preventDefault();

              const form =
                new FormData(
                  event.currentTarget
                );

              const name =
                form.get("name");

              const email =
                form.get("email");

              const message =
                form.get("message");

              window.location.href =
                `mailto:${EMAIL}?subject=` +
                encodeURIComponent(
                  `Portfolio Contact from ${name}`
                ) +
                `&body=` +
                encodeURIComponent(
                  `${message}\n\nReply to: ${email}`
                );
            }}
          >
            <label>
              Name

              <input
                name="name"
                required
                placeholder="Your name"
              />
            </label>

            <label>
              Email

              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </label>

            <label>
              Message

              <textarea
                name="message"
                required
                rows="5"
                placeholder="Tell me what's on your mind..."
              />
            </label>

            <button
              className="primary"
              type="submit"
            >
              SEND MESSAGE
              <Icon>{icons.send}</Icon>
            </button>

            <small>
              This opens your email client; no
              backend is pretending to send mail.
            </small>
          </motion.form>
        </section>
      </main>

      {/* =================================================
          FOOTER
      ================================================= */}

      <footer>
        <div>
          <strong>
            SRUSHTI SWAROOP PARIDA
            <span>.</span>
          </strong>

          <small>
            Final-Year B.Tech CSE Student
          </small>
        </div>

        <div className="socials">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            GH
          </a>

          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            in
          </a>

          <a
            href={`mailto:${EMAIL}`}
            aria-label="Email"
          >
            ✉
          </a>
        </div>

        <p>
          © 2026 Srushti Swaroop Parida · Built
          with curiosity + code.
        </p>
      </footer>
    </div>
  );
}

createRoot(
  document.getElementById("root")
).render(<App />);