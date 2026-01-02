import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaFigma,
} from "react-icons/fa";
import { SiMongodb, SiPostgresql, SiExpress } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "React", icon: <FaReact /> },
    { name: "React Native", icon: <FaReact /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express", icon: <SiExpress /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "Docker", icon: <FaDocker /> },
    { name: "Git", icon: <FaGitAlt /> },
    { name: "GitHub", icon: <FaGithub /> },
    { name: "Figma", icon: <FaFigma /> },
  ];

  // MOBILE BREAKPOINTS
  const isMobile = window.innerWidth <= 768;

  const styles = {
    section: {
      background: "#020617",
      padding: isMobile ? "30px 10px" : "90px 60px",
      color: "#ffffff",
    },
    container: {
      maxWidth: "1000px",
      margin: "0 auto",
    },
    title: {
      fontSize: isMobile ? "26px" : "42px",
      fontWeight: "700",
      textAlign: "center",
      marginBottom: isMobile ? "8px" : "20px",
      background: "linear-gradient(90deg,#38bdf8,#06b6d4)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    subtitle: {
      textAlign: "center",
      color: "#94a3b8",
      marginBottom: isMobile ? "20px" : "40px",
      fontSize: isMobile ? "12px" : "15px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "repeat(2, 1fr)"
        : "repeat(4, 1fr)",
      gap: isMobile ? "10px" : "18px",
    },
    
    icon: {
      fontSize: isMobile ? "18px" : "26px",
      display: "block",
      marginBottom: isMobile ? "4px" : "10px",
      color: "#38bdf8",
    },
  };

  return (
    <section id="skills" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Skills</h2>
        <p style={styles.subtitle}>Technologies & tools I work with</p>

        <div style={styles.grid}>
          {skills.map((skill) => (
            <div key={skill.name} className="skill-card" style={styles.card}>
              <span style={styles.icon}>{skill.icon}</span>
              {skill.name}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skill-card:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 8px 18px rgba(0,0,0,0.35);
        }
      `}</style>
    </section>
  );
}
