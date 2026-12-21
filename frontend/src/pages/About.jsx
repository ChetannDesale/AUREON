
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/info-pages.css';

const About = () => {
  const features = [
    {
      number: '01',
      title: 'Explore Products',
      description:
        'Browse a multi-category product collection through a simple and organized shopping interface.',
    },
    {
      number: '02',
      title: 'Easy Shopping',
      description:
        'Experience product details, shopping cart functionality, and a streamlined checkout journey.',
    },
    {
      number: '03',
      title: 'User Authentication',
      description:
        'Explore registration, login, account management, and role-based access functionality.',
    },
    {
      number: '04',
      title: 'Order Management',
      description:
        'Explore order management and administrative tools that demonstrate e-commerce workflows.',
    },
  ];

  const skills = [
    'Java',
    'JavaScript',
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'RESTful APIs',
    'JWT Authentication',
    'Redux Toolkit',
    'HTML5',
    'CSS3',
    'Git',
    'GitHub',
  ];

  return (
    <div className="info-page about-page">

      {/* About AUREON */}
      <section className="info-hero about-hero">
        <span className="info-eyebrow">GET TO KNOW US</span>
        <h1>About AUREON</h1>
        <p>
          A modern multi-category e-commerce experience,
          bringing different product categories together
          in one convenient digital destination.
        </p>
        <Link to="/shop" className="btn">
          Explore Our Store
        </Link>
      </section>

      {/* Introduction */}
      <section className="info-section about-intro">
        <div className="info-section-heading">
          <span className="info-eyebrow">OUR INTRODUCTION</span>
          <h2>One Platform. Many Possibilities.</h2>
        </div>

        <p>
          AUREON is a full-stack e-commerce demonstration
          project developed to showcase the experience and
          functionality of a modern online shopping platform.
          It brings multiple product categories together in
          a clean, user-friendly shopping environment.
        </p>

        <p>
          From discovering products and managing a shopping
          cart to exploring account features and order
          management, AUREON demonstrates how different
          parts of an e-commerce application work together.
        </p>
      </section>

      {/* Store Features */}
      <section className="info-section about-features">
        <div className="info-section-heading">
          <span className="info-eyebrow">WHAT YOU CAN EXPLORE</span>
          <h2>Designed Around the Shopping Journey</h2>
        </div>

        <div className="info-feature-grid">
          {features.map((feature) => (
            <article
              className="info-feature-card"
              key={feature.number}
            >
              <span className="info-feature-number">
                {feature.number}
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Developer Introduction */}
      <section className="info-section developer-section">
        <div className="info-section-heading">
          <span className="info-eyebrow">BEHIND THE PROJECT</span>
          <h2>Meet the Developer</h2>
        </div>

        <div className="developer-card">
          <div className="developer-avatar">CD</div>

          <div className="developer-details">
            <h2>Chetan Vinod Desale</h2>

            <h3>
              Full-Stack Developer | Backend Development Enthusiast
            </h3>

            <p>
              I am a Full-Stack Developer passionate about
              building practical web applications, developing
              scalable solutions, and solving real-world
              problems through technology. I enjoy working
              across frontend and backend technologies to
              create functional and user-friendly applications.
            </p>

            <p>
              Through projects like AUREON, I apply my
              knowledge of full-stack development, strengthen
              my problem-solving abilities, and continuously
              explore modern technologies to build better
              software solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="info-section developer-skills">
        <div className="info-section-heading">
          <span className="info-eyebrow">TECHNICAL EXPERTISE</span>
          <h2>Technologies & Skills</h2>
          <p>
            Technologies used in my development journey
            and project work.
          </p>
        </div>

        <div className="developer-skill-list">
          {skills.map((skill) => (
            <span className="developer-skill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Project Details */}
      <section className="info-section developer-project">
        <div className="info-section-heading">
          <span className="info-eyebrow">FEATURED PROJECT</span>
          <h2>AUREON – Full-Stack E-Commerce Platform</h2>
        </div>

        <div className="developer-project-card">
          <p>
            AUREON is a multi-category e-commerce
            demonstration application developed using the
            MERN stack. The project focuses on demonstrating
            the architecture and functionality of a modern
            online shopping platform.
          </p>

          <h3>Key Features</h3>

          <ul>
            <li>
              Product browsing and category-based shopping.
            </li>
            <li>
              User registration and JWT-based authentication.
            </li>
            <li>
              Shopping cart and checkout workflow demonstration.
            </li>
            <li>
              Admin dashboard and product management.
            </li>
            <li>
              Order and user management functionality.
            </li>
            <li>
              MongoDB database integration and REST APIs.
            </li>
          </ul>

          <h3>Technology Stack</h3>

          <p>
            React.js, Redux Toolkit, Node.js, Express.js,
            MongoDB, Mongoose, JWT, and Cloudinary.
          </p>
        </div>
      </section>

      {/* Social Links */}
      <section className="info-section developer-connect">
        <div className="info-section-heading">
          <span className="info-eyebrow">LET'S CONNECT</span>
          <h2>Connect With Me</h2>
          <p>
            Feel free to explore my work or get in touch.
          </p>
        </div>

        <div className="developer-social-links">

          {/* GitHub */}
          <a
            href="https://github.com/ChetannDesale"
            target="_blank"
            rel="noopener noreferrer"
            className="developer-social-link"
            aria-label="Visit my GitHub profile"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
              />
            </svg>
            <span>GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/chetan-desale-4a904a36b/"
            target="_blank"
            rel="noopener noreferrer"
            className="developer-social-link"
            aria-label="Visit my LinkedIn profile"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 18H5V9h3ZM6.5 7.8a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.4c0-1.05-.02-2.4-1.47-2.4-1.47 0-1.7 1.15-1.7 2.33V18h-3V9h2.88v1.23h.04a3.16 3.16 0 0 1 2.84-1.56C18.63 8.67 19 10.6 19 13.1Z"
              />
            </svg>
            <span>LinkedIn</span>
          </a>

          {/* Email */}
          <a
            href="mailto:desalechetan9997@gmail.com"
            className="developer-social-link"
            aria-label="Send me an email"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm-.4 4.25-6.5 4.88a1.83 1.83 0 0 1-2.2 0L4.4 8.25a1 1 0 1 1 1.2-1.6l6.4 4.8 6.4-4.8a1 1 0 0 1 1.2 1.6Z"
              />
            </svg>
            <span>Email</span>
          </a>

        </div>
      </section>

      {/* Project Transparency */}
      <section className="info-notice">
        <span className="info-eyebrow">PROJECT TRANSPARENCY</span>
        <h2>A Demonstration Project</h2>
        <p>
          AUREON is developed for educational, learning,
          and portfolio demonstration purposes. Product
          listings, prices, accounts, orders, and payment
          flows are intended to demonstrate application
          functionality and should not be treated as
          confirmation of a real retail transaction.
        </p>
      </section>

    </div>
  );
};

export default About;
