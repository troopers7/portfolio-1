import React, { useState, useEffect } from "react";

export default function Contact() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    section: {
      padding: isMobile ? "60px 16px" : "90px 20px",
      background: "#010417",
      color: "#fff",
      textAlign: "center",
    },
    heading: {
      fontSize: isMobile ? "1.9rem" : "2.6rem",
      marginBottom: "40px",
      color: "#38bdf8",
    },
    card: {
      maxWidth: "520px",
      margin: "0 auto",
      background: "rgba(15,23,42,0.85)",
      borderRadius: "22px",
      padding: "28px",
      display: "flex",
      flexDirection: "column",
      gap: "18px",
      boxShadow: "0 0 40px rgba(56,189,248,0.15)",
    },
    message: {
      background: "#020617",
      padding: "16px 20px",
      borderRadius: "16px",
      textAlign: "left",
      fontSize: isMobile ? "14px" : "15px",
      color: "#e5e7eb",
    },
    action: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "14px 18px",
      borderRadius: "16px",
      textDecoration: "none",
      fontWeight: "600",
      transition: "all 0.3s ease",
    },
    icon: {
      width: "42px",
      height: "42px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
    },
    whatsapp: {
      background: "#22c55e",
      color: "#022c22",
    },
    whatsappIcon: {
      background: "#16a34a",
    },
    email: {
      background: "#3b82f6",
      color: "#020617",
    },
    emailIcon: {
      background: "#2563eb",
    },
    call: {
      background: "#facc15",
      color: "#020617",
    },
    callIcon: {
      background: "#eab308",
    },
    text: {
      flex: 1,
      textAlign: "left",
    },
  };

  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.heading}>Let’s Connect 💬</h2>

      <div style={styles.card}>
        <div style={styles.message}>
          👋 Hi! I’m open to work,internship, freelance work & collaborations.
        </div>

        {/* WhatsApp */}
        <a
          href="https://wa.me/918270643497?text=Hi%20Rifaideen,%20I%20saw%20your%20portfolio!"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...styles.action, ...styles.whatsapp }}
        >
          <div style={{ ...styles.icon, ...styles.whatsappIcon }}>💬</div>
          <div style={styles.text}>Message on WhatsApp</div>
        </a>

        {/* Email */}
        <a
          href="mailto:needrifai786@gmail.com"
          style={{ ...styles.action, ...styles.email }}
        >
          <div style={{ ...styles.icon, ...styles.emailIcon }}>📧</div>
          <div style={styles.text}>Send an Email</div>
        </a>

        {/* Call */}
        <a
          href="tel:+918270643497"
          style={{ ...styles.action, ...styles.call }}
        >
          <div style={{ ...styles.icon, ...styles.callIcon }}>📞</div>
          <div style={styles.text}>Call Me</div>
        </a>
      </div>
    </section>
  );
}
