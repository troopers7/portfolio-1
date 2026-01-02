import React from "react";

export default function About() {
  const isMobile = window.innerWidth <= 768;

  const styles = {
    section: {
      width: "100%",
      minHeight: "100vh",
      background: "linear-gradient(120deg, #020617 0%, #0f172a 60%)",
      padding: isMobile ? "60px 20px" : "100px 80px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },

    container: {
      width: "100%",
      maxWidth: "1200px",
      margin: "0 auto",
    },

    title: {
      fontSize: isMobile ? "28px" : "42px",
      color: "#38bdf8",
      marginBottom: isMobile ? "30px" : "50px",
      textAlign: "center",
    },

    grid: {
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: isMobile ? "35px" : "60px",
    },

    card: {
      flex: 1,
      background: "rgba(15,23,42,0.7)",
      padding: isMobile ? "22px" : "32px",
      borderRadius: "16px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
    },

    cardTitle: {
      fontSize: isMobile ? "20px" : "26px",
      color: "#38bdf8",
      marginBottom: "20px",
    },

    text: {
      fontSize: isMobile ? "15px" : "18px",
      lineHeight: "1.8",
      color: "#cbd5f5",
      marginBottom: "18px",
      textAlign: isMobile ? "justify" : "left",
    },

    eduItem: {
      marginBottom: "22px",
    },

    degree: {
      fontSize: isMobile ? "15px" : "18px",
      color: "#e5e7eb",
      fontWeight: "600",
    },

    institute: {
      color: "#cbd5f5",
      marginTop: "6px",
    },

    meta: {
      color: "#94a3b8",
      fontSize: "14px",
      marginTop: "4px",
    },
  };

  return (
    <section id="about-education" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>About & Education</h2>

        <div style={styles.grid}>
          {/* ---------- ABOUT ME ---------- */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>About Me</h3>

            <p style={styles.text}>
              I’m an Information Technology graduate from
              <strong> Mohamed Sathak Engineering College</strong> with a CGPA of
              <strong> 8.14</strong>.
            </p>

            <p style={styles.text}>
              My primary focus is on <strong>React</strong>,{" "}
              <strong>React Native</strong>, and <strong>Node.js</strong>, where I
              build scalable, user-friendly applications with clean UI/UX.
            </p>

            <p style={styles.text}>
              I enjoy solving real-world problems, learning new technologies,
              and delivering high-quality digital products.
            </p>
          </div>

          {/* ---------- EDUCATION ---------- */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Education</h3>

            <div style={styles.eduItem}>
              <div style={styles.degree}>
                B.Tech – Information Technology
              </div>
              <div style={styles.institute}>
                Mohamed Sathak Engineering College
              </div>
              <div style={styles.meta}>
                CGPA: 8.14 | 2022 – Present
              </div>
            </div>

            <div style={styles.eduItem}>
              <div style={styles.degree}>
                Higher Secondary Certificate (HSC)
              </div>
              <div style={styles.institute}>
                Bahurdeen Boys Govt High School
              </div>
              <div style={styles.meta}>
                75% | 2021 – 2022
              </div>
            </div>

            <div style={styles.eduItem}>
              <div style={styles.degree}>
                Secondary School Leaving Certificate (SSLC)
              </div>
              <div style={styles.institute}>
                Arabi Oliyullah High School
              </div>
              <div style={styles.meta}>
                71% | 2019 – 2020
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
