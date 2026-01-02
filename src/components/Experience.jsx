import React from "react";

export default function Experience() {
  const experiences = [
    {
      role: "Web Developer Intern",
      company: "Astro Web Solution",
      duration: "July - August 2025",
      details: "Worked on web development projects including frontend and backend integrations.",
    },
    {
      role: "Backend Developer with Database Intern",
      company: "Movicloud Labs Private Limited",
      duration: "May - June 2025 (1 Month)",
      details: "Worked on backend development and database management tasks during internship.",
    },
    {
      role: "Software Development Intern",
      company: "Skill Craft Technology",
      duration: "Nov 1 - Nov 30, 2024",
      details: "Worked on software development tasks and small project modules.",
    },
    {
      role: "Freelance Developer",
      company: "Personal Projects",
      duration: "2023 - Present",
      details: "Developed full stack web and mobile applications for freelance clients.",
    },
    {
      role: "Diploma in Computer Application Intern",
      company: "SRM Learning Tree Pvt Ltd",
      duration: "Jan 2022 - June 2022",
      details: "Completed internship related to computer applications and basic software development.",
    },
  ];

  const isMobile = window.innerWidth <= 768;

  const styles = {
    section: {
      background: "#020617",
      color: "#ffffff",
      padding: isMobile ? "40px 15px" : "80px 60px",
    },
    container: {
      maxWidth: "1000px",
      margin: "0 auto",
      position: "relative",
    },
    title: {
      fontSize: isMobile ? "28px" : "42px",
      fontWeight: "700",
      textAlign: "center",
      marginBottom: isMobile ? "25px" : "50px",
      background: "linear-gradient(90deg,#38bdf8,#06b6d4)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    timeline: {
      position: "relative",
      margin: "0 auto",
      padding: isMobile ? "0" : "0 20px",
    },
    card: {
      position: "relative",
      background: "#0f172a",
      borderRadius: "12px",
      border: "1px solid #1e293b",
      padding: isMobile ? "12px 12px" : "20px 24px",
      width: isMobile ? "100%" : "45%",
      marginBottom: "50px",
      transition: "transform 0.25s ease, box-shadow 0.25s ease",
    },
    left: {
      marginRight: isMobile ? "0" : "55%",
      textAlign: isMobile ? "left" : "right",
    },
    right: {
      marginLeft: isMobile ? "0" : "55%",
      textAlign: "left",
    },
    dot: {
      position: "absolute",
      top: "20px",
      width: "14px",
      height: "14px",
      background: "#38bdf8",
      borderRadius: "50%",
      border: "3px solid #0f172a",
      left: isMobile ? "10px" : "-7px",
    },
    role: {
      fontSize: isMobile ? "16px" : "18px",
      fontWeight: "700",
      color: "#38bdf8",
      marginBottom: "4px",
    },
    company: {
      fontSize: isMobile ? "14px" : "16px",
      fontWeight: "500",
      color: "#94a3b8",
      marginBottom: "4px",
    },
    duration: {
      fontSize: isMobile ? "12px" : "14px",
      color: "#6b7280",
      marginBottom: "8px",
    },
    details: {
      fontSize: isMobile ? "12px" : "14px",
      color: "#cbd5f5",
      lineHeight: "1.6",
    },
  };

  return (
    <section id="experience" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Experience</h2>

        <div style={styles.timeline}>
          {experiences.map((exp, index) => {
            const side = index % 2 === 0 ? styles.left : styles.right;
            return (
              <div key={index} style={{ ...styles.card, ...side }} className="exp-card">
                <span style={styles.dot}></span>
                <p style={styles.role}>{exp.role}</p>
                <p style={styles.company}>{exp.company}</p>
                <p style={styles.duration}>{exp.duration}</p>
                <p style={styles.details}>{exp.details}</p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .exp-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 10px 25px rgba(0,0,0,0.45);
        }

        /* Timeline vertical line for desktop */
        @media (min-width: 769px) {
          div[style*="timeline"]::before {
            content: '';
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 3px;
            background: #374151;
          }
        }
      `}</style>
    </section>
  );
}
