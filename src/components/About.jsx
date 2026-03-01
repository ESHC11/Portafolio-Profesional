import React from 'react';
import { FaCode, FaGraduationCap, FaLaptopCode } from 'react-icons/fa';
import './About.css';

const stats = [
  { icon: <FaCode />, value: '5to', label: 'Cuatrimestre' },
  { icon: <FaLaptopCode />, value: '4', label: 'Proyectos' },
  { icon: <FaGraduationCap />, value: 'Des.', label: 'Software' },
];

function About() {
  return (
    <section id="about" className="about">
      <h2 className="section-title">
        Sobre <span>mí</span>
      </h2>

      <div className="about-container">
        <div className="about-text">
          <p>
            Soy estudiante de <strong>5to cuatrimestre de Desarrollo de Software</strong>,
            apasionado por construir soluciones digitales funcionales y bien diseñadas.
            Me enfoco en el desarrollo web, trabajando tanto en el frontend como en el backend.
          </p>
          <p>
            Disfruto aprender nuevas tecnologías y enfrentar retos técnicos reales.
            Cada proyecto es una oportunidad para crecer y aplicar lo que aprendo en
            el aula a problemas del mundo real.
          </p>
          <a href="#contact" className="btn-primary" style={{ marginTop: '20px' }}>
            Contáctame
          </a>
        </div>

        <div className="about-stats">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-icon">{s.icon}</div>
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
