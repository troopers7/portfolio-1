import React from "react";

export default function Hero() {
  const isMobile = window.innerWidth <= 768;

  const styles = {
    hero: {
      minHeight: "calc(100vh - 70px)",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(120deg, #020617 0%, #0f172a 60%)",
      padding: isMobile ? "0 20px" : "0 80px",
      marginTop: "80px",
    },

    container: {
      maxWidth: "1200px",
      width: "100%",
      display: "flex",
      flexDirection: isMobile ? "column-reverse" : "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "50px",
    },

    content: {
      flex: 1,
    },

    imageWrap: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
    },

    image: {
      width: isMobile ? "220px" : "320px",
      height: isMobile ? "220px" : "320px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "4px solid #38bdf8",
      boxShadow: "0 0 40px rgba(56,189,248,0.35)",
    },

    small: {
      color: "#94a3b8",
      fontSize: "14px",
    },

    title: {
      fontSize: isMobile ? "42px" : "64px",
      fontWeight: "700",
      lineHeight: "1.1",
      margin: "10px 0",
    },

    highlight: {
      color: "#38bdf8",
    },

    role: {
      fontSize: isMobile ? "20px" : "28px",
      marginTop: "10px",
      color: "#cbd5f5",
    },

    desc: {
      maxWidth: "620px",
      marginTop: "20px",
      fontSize: "16px",
      lineHeight: "1.7",
      color: "#94a3b8",
    },

    buttons: {
      marginTop: "35px",
      display: "flex",
      gap: "15px",
      flexWrap: "wrap",
    },

    btn: {
      padding: "14px 32px",
      borderRadius: "10px",
      fontWeight: "600",
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    },

    primary: {
      background: "#38bdf8",
      color: "#020617",
      border: "1px solid #38bdf8",
    },

    secondary: {
      background: "transparent",
      color: "#38bdf8",
      border: "1px solid #38bdf8",
    },
  };

  return (
    <section id="home" style={styles.hero}>
      <div style={styles.container}>
        {/* LEFT CONTENT */}
        <div style={styles.content}>
          <p style={styles.small}>Hi, I'm</p>

          <h1 style={styles.title}>
            S. <span style={styles.highlight}>Rifaideen</span>
          </h1>

          <h3 style={styles.role}>Full Stack & Mobile App Developer</h3>

          <p style={styles.desc}>
            I build scalable web applications and mobile apps using
            React, React Native, Node.js and modern UI/UX practices.
          </p>

          <div style={styles.buttons}>
            <a href="#projects" style={{ ...styles.btn, ...styles.primary }}>
              View Projects
            </a>

            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...styles.btn, ...styles.secondary }}
            >
              📄 View Resume
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div style={styles.imageWrap}>
          <img
            src="/profile.jpeg"
            alt="Rifaideen Profile"
            style={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
