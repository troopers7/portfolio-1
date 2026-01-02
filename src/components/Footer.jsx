import React from "react";

export default function Footer() {
  const isMobile = window.innerWidth <= 600;

  const styles = {
    footer: {
      backgroundColor: "#010417",
      color: "#ffffff",
      textAlign: "center",
      padding: isMobile ? "25px 15px" : "40px 20px",
      fontFamily: "Arial, sans-serif",
      borderTop: "1px solid #1e293b",
    },
    text: {
      fontSize: isMobile ? "0.85rem" : "0.95rem",
      margin: "5px 0",
    },
    link: {
      color: "#3b82f6",
      textDecoration: "none",
      margin: "0 8px",
      transition: "color 0.3s",
    },
  };

  return (
    <footer style={styles.footer}>
      <p style={styles.text}>
        &copy; {new Date().getFullYear()} Rifaideen. All rights reserved.
      </p>
      <p style={styles.text}>
        Connect with me: 
        <a
          href="https://www.linkedin.com/in/rifaideen-s4"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          LinkedIn
        </a>
        |
        <a
          href="https://github.com/troopers7"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          GitHub
        </a>
        |
        <a
          href="mailto:needrifai786@gmail.com"
          style={styles.link}
        >
          Email
        </a>
      </p>

      {/* Hover effect for links */}
      <style>{`
        a:hover {
          color: #60a5fa;
        }
      `}</style>
    </footer>
  );
}
