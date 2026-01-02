import React, { useState, useEffect } from "react";

export default function ExtraCurricular() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    section: {
      minHeight: "100vh",
      background: "#020617",
      padding: isMobile ? "60px 20px" : "100px 80px",
    },
    title: {
      textAlign: "center",
      color: "#38bdf8",
      fontSize: isMobile ? "28px" : "40px",
      marginBottom: "50px",
    },
    card: {
      maxWidth: "800px",
      margin: "0 auto 25px",
      background: "rgba(30,41,59,0.7)",
      padding: "25px",
      borderRadius: "14px",
      color: "#e5e7eb",
    },
    award: {
      fontSize: isMobile ? "15px" : "18px",
      fontWeight: "600",
    },
    meta: {
      color: "#94a3b8",
      marginTop: "6px",
      fontSize: "14px",
    },
    list: {
      maxWidth: "900px",
      margin: "0 auto",
    },
    item: {
      background: "rgba(15,23,42,0.7)",
      padding: "20px",
      borderRadius: "14px",
      marginBottom: "18px",
      color: "#e5e7eb",
      fontSize: isMobile ? "15px" : "17px",
    },
  };

  return (
    <>
      {/* Achievements Section */}
      <section id="achievements" style={styles.section}>
        <h2 style={styles.title}>Achievements & Awards</h2>

        {/* Tech Achievements */}
        <div style={styles.card}>
          <div style={styles.award}>
            🏆 Best Project Award – State Level Project Expo
          </div>
          <div style={styles.meta}>February 2025</div>
        </div>

        <div style={styles.card}>
          <div style={styles.award}>
            🥇 1st Place – District Level Project Expo (YUVA UTSAV)
          </div>
          <div style={styles.meta}>2024 – 2025</div>
        </div>

        {/* Sports Achievements */}
        <div style={styles.card}>
          <div style={styles.award}>
            ⚽ Anna University Inter-College Football Champion
          </div>
          <div style={styles.meta}>Winner – 2022</div>
        </div>

        <div style={styles.card}>
          <div style={styles.award}>
            🥈 Anna University Inter-College Football Tournament
          </div>
          <div style={styles.meta}>Runner-Up – 2025</div>
        </div>

        <div style={styles.card}>
          <div style={styles.award}>
            🏅 District Level Football Tournaments
          </div>
          <div style={styles.meta}>
            Won multiple trophies across various district-level tournaments
          </div>
        </div>
      </section>

      {/* Extra Curricular Section */}
      <section id="extra" style={styles.section}>
        <h2 style={styles.title}>Certificates & Extra Curricular</h2>

        <div style={styles.list}>
          <div style={styles.item}>
            Diploma in Computer Application – SRM Learning Tree Pvt. Ltd
          </div>
          <div style={styles.item}>
            Full Stack Web Development – Novitech R&D Private Ltd
          </div>
          <div style={styles.item}>
            Software Developer Intern – SkillCraft Private Ltd
          </div>
          <div style={styles.item}>
            Introduction to R – Great Learning
          </div>
        </div>
      </section>
    </>
  );
}
