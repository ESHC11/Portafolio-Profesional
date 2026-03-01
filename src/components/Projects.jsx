import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    title: 'Inventario MEX',
    description:
      'Sistema de gestión de inventario desarrollado en Python. Permite administrar productos, stock y movimientos de manera eficiente.',
    tags: ['Python'],
    github: 'https://github.com/ESHC11/Inventario_MEX',
    demo: null,
    color: '#2563eb',
  },
  {
    title: 'JS Canario',
    description:
      'Sitio web para tienda de ropa desarrollado con JavaScript. Incluye catálogo de productos y diseño responsivo.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/ESHC11/JS-Canario',
    demo: 'https://js-canario.vercel.app',
    color: '#38bdf8',
  },
  {
    title: 'PinkShop',
    description:
      'CRUD completo para tienda de ropa. Gestión de productos con operaciones de crear, leer, actualizar y eliminar.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/ESHC11/PinkShop',
    demo: null,
    color: '#6366f1',
  },
  {
    title: 'Sal y Pimienta',
    description:
      'Proyecto universitario. Sitio web desarrollado con HTML, CSS y JavaScript como parte de mi formación académica en Desarrollo de Software.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/ESHC11/Sal-y-Pimienta',
    demo: 'https://sal-y-pimienta.vercel.app',
    color: '#0ea5e9',
  },
];

function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">
        Mis <span>Proyectos</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className={`project-card ${hovered === index ? 'hovered' : ''}`}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            style={{ '--accent': project.color }}
          >
            <div className="project-top">
              <div
                className="project-number"
                style={{ color: project.color }}
              >
                0{index + 1}
              </div>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Ver código en GitHub"
                >
                  <FaGithub />
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Ver demo en vivo"
                  >
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="project-tag"
                  style={{ borderColor: project.color, color: project.color }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
