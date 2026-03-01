import React from 'react';
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaDatabase,
} from 'react-icons/fa';
import { SiJavascript, SiMongodb, SiTailwindcss, SiFigma } from 'react-icons/si';
import './Skills.css';

const skills = [
  { icon: <FaReact />, name: 'React', level: 55, color: '#61DAFB' },
  { icon: <SiJavascript />, name: 'JavaScript', level: 65, color: '#F7DF1E' },
  { icon: <FaNodeJs />, name: 'Node.js', level: 45, color: '#68A063' },
  { icon: <FaHtml5 />, name: 'HTML5', level: 75, color: '#E34F26' },
  { icon: <FaCss3Alt />, name: 'CSS3', level: 70, color: '#1572B6' },
  { icon: <SiMongodb />, name: 'MongoDB', level: 40, color: '#47A248' },
  { icon: <FaGitAlt />, name: 'Git', level: 55, color: '#F05032' },
  { icon: <FaDatabase />, name: 'SQL', level: 50, color: '#336791' },
  { icon: <SiTailwindcss />, name: 'Tailwind', level: 48, color: '#38B2AC' },
  { icon: <SiFigma />, name: 'Figma', level: 35, color: '#F24E1E' },
];

function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 className="section-title">
        Mis <span>Skills</span>
      </h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon" style={{ color: skill.color }}>
              {skill.icon}
            </div>
            <h4>{skill.name}</h4>
            <div className="skill-bar-bg">
              <div
                className="skill-bar-fill"
                style={{
                  width: `${skill.level}%`,
                  background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
                }}
              ></div>
            </div>
            <span className="skill-percent">{skill.level}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
