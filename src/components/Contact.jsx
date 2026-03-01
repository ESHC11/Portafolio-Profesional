import React, { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes integrar EmailJS, Formspree, etc.
    console.log('Formulario enviado:', form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">
        <span>Contacto</span>
      </h2>

      <div className="contact-container">
        {/* Info */}
        <div className="contact-info">
          <h3>¡Hablemos!</h3>
          <p>
            ¿Tienes un proyecto en mente o quieres colaborar? ¡Escríbeme y te
            respondo lo antes posible!
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <FaEnvelope />
              <span>camsaul589@gmail.com</span>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt />
              <span>Hidalgo, México</span>
            </div>
          </div>

          <div className="contact-social">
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

        {/* Formulario */}
        <form className="contact-form" onSubmit={handleSubmit}>
          {sent && (
            <div className="form-success">
              ✅ ¡Mensaje enviado! Me pondré en contacto pronto.
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">Nombre</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Tu nombre"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="tu@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Mensaje</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="¿En qué puedo ayudarte?"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            Enviar mensaje
          </button>
        </form>
      </div>

      <footer className="footer">
        <p>
          Diseñado y desarrollado por <span>Eric Saúl</span> · {new Date().getFullYear()}
        </p>
      </footer>
    </section>
  );
}

export default Contact;
