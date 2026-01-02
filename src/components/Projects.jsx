import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "Interact Plus",
      desc: "Mobile app to check food and drug interactions.",
      tech: "React Native, Expo",
      demo: "https://drive.google.com/file/d/1sJ09fmMMHN-yr51BHBjn4HuqCjEuhhkn/view?usp=drivesdk",
      github: "#",
    },
     {
      title: "Custom Hiring Centre (CHC) App",
      desc: "Farmers rent agricultural machinery with multi-language support.",
      tech: "React Native, Firebase, AsyncStorage",
      demo: "https://drive.google.com/file/d/1sNqnlT-pqqKbSkfRTUC5ZH_kCgy6jnp1/view?usp=drivesdk",
      github: "#",
    },
    {
      title: "learn-site",
      desc: "Live class check-in with real-time updates.",
      tech: "React Native, Node.js, GraphQL, Socket.io",
      demo: "https://drive.google.com/file/d/1sGVnkHI1aNj5D6rAuDh0I2xVhhNtUNoR/view?usp=drivesdk",
      github: "#",
    },
    {
      title: "Real-Time Event Check-In App",
      desc: "Live event check-in with real-time updates.",
      tech: "React Native, Node.js, GraphQL, Socket.io",
      demo: "#",
      github: "#",
    },
    {
      title: "Eco Guard Wildlife System",
      desc: "AI-based wildlife detection and repeller system.",
      tech: "Python, OpenCV, Embedded Systems",
      demo: "#",
      github: "#",
    },
    {
      title: "Hospital Management System",
      desc: "Web-based system to manage hospital operations.",
      tech: "React, Node.js, MongoDB, REST API",
      demo: "#",
      github: "#",
    },
    {
      title: "kilakarai eratha uravugal",
      desc: "Web-site to manage blood donation operations.",
      tech: "HTML, CSS, JAVASCRIPT, ",
      demo: "www.kilakaraierathauravugal.org",
      github: "https://github.com/troopers7/klk",
    },
   
  ];

  const width = window.innerWidth;
  const isMobile = width <= 600;
  const isTablet = width > 600 && width <= 1024;

  const styles = {
    section: {
      padding: isMobile ? "40px 16px" : "70px 60px",
      background: "#020617",
      color: "#ffffff",
    },

    heading: {
      textAlign: "center",
      fontSize: isMobile ? "1.8rem" : "2.4rem",
      fontWeight: "700",
      marginBottom: isMobile ? "30px" : "50px",
      background: "linear-gradient(90deg,#38bdf8,#06b6d4)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2, 1fr)"
        : "repeat(3, 1fr)", // 💻 laptop
      gap: isMobile ? "18px" : "28px",
      maxWidth: "1200px",
      margin: "0 auto",
    },

    card: {
      background: "linear-gradient(135deg,#0f172a,#020617)",
      borderRadius: "14px",
      padding: "22px",
      border: "1px solid #1e293b",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      transition: "transform 0.25s ease, box-shadow 0.25s ease",
    },

    title: {
      fontSize: "1.25rem",
      fontWeight: "600",
      color: "#facc15",
      marginBottom: "8px",
    },

    desc: {
      fontSize: "0.95rem",
      color: "#cbd5f5",
      lineHeight: "1.6",
      marginBottom: "12px",
    },

    tech: {
      fontSize: "0.85rem",
      color: "#38bdf8",
      marginBottom: "16px",
    },

    actions: {
      display: "flex",
      gap: "12px",
      marginTop: "auto",
    },

    btn: {
      flex: 1,
      textAlign: "center",
      padding: "8px 0",
      borderRadius: "8px",
      textDecoration: "none",
      fontWeight: "600",
      fontSize: "0.85rem",
      color: "#020617",
      background: "#38bdf8",
    },

    github: {
      background: "#10b981",
    },
  };

  return (
    <section id="projects" style={styles.section}>
      <h2 style={styles.heading}>Projects</h2>

      <div style={styles.grid}>
        {projects.map((p, i) => (
          <div key={i} className="project-card" style={styles.card}>
            <div>
              <h3 style={styles.title}>{p.title}</h3>
              <p style={styles.desc}>{p.desc}</p>
              <p style={styles.tech}>{p.tech}</p>
            </div>

            <div style={styles.actions}>
              <a href={p.demo} style={styles.btn} target="_blank">
                Demo
              </a>
              <a
                href={p.github}
                style={{ ...styles.btn, ...styles.github }}
                target="_blank"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* 🔒 Hover only for cards */}
      <style>{`
        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.5);
        }
      `}</style>
    </section>
  );
}
