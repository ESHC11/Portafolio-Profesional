import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Hero.css';

function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Fondo decorativo */}
      <div className="hero-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="hero-content">
        <p className="hero-greeting">¡Hola, soy</p>
        <h1 className="hero-name">Eric Saúl</h1>
        <h2 className="hero-title">
          Desarrollador <span>Full Stack</span>
        </h2>
        <p className="hero-desc">
          Apasionado por crear experiencias web modernas, funcionales y con gran
          atención al detalle. Transformo ideas en código.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            Ver proyectos
          </a>
          <a href="#contact" className="btn-outline">
            Contáctame
          </a>
        </div>

        <div className="hero-social">
          <a
            href="https://github.com/ESHC11"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/eric-saúl-hernández-camargo-1170833a6"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

        </div>
      </div>

      <div className="hero-image">
        <div className="hero-avatar">
          <img src="/avatar.png" alt="Eric Saúl" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '36px' }} />
        </div>
        <div className="hero-ring"></div>
      </div>
    </section>
  );
}

export default Hero;
