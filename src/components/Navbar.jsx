import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Portfolio</h2>

      {/* Desktop Links */}
      <div style={styles.linksDesktop}>
        {["home", "about", "skills", "projects", "contact"].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            style={styles.link}
            onMouseEnter={(e) => (e.target.style.color = "#06b6d4")}
            onMouseLeave={(e) => (e.target.style.color = "#ffffff")}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <div
        style={styles.menuBtn}
        onClick={() => setOpen(!open)}
      >
        ☰
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={styles.mobileMenu}>
          {["home", "about", "skills", "projects", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              style={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "70px",
    background: "rgba(2,6,23,0.95)",
    backdropFilter: "blur(8px)",
    padding: "0 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 1000,
  },

  logo: {
    color: "#38bdf8",
    fontSize: "1.4rem",
    fontWeight: "700",
    margin: 0,
  },

  /* Desktop */
  linksDesktop: {
    display: "flex",
    gap: "20px",
  },

  link: {
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "0.95rem",
    lineHeight: "70px",
    transition: "color 0.2s ease",
  },

  /* Mobile */
  menuBtn: {
    display: "none",
    fontSize: "26px",
    color: "#ffffff",
    cursor: "pointer",
  },

  mobileMenu: {
    position: "absolute",
    top: "70px",
    left: 0,
    width: "100%",
    background: "#020617",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "10px 0",
  },

  mobileLink: {
    color: "#ffffff",
    textDecoration: "none",
    padding: "12px 0",
    fontSize: "1rem",
  },
};

/* 🔥 MOBILE RESPONSIVE HACK (inline way) */
if (window.innerWidth <= 768) {
  styles.linksDesktop.display = "none";
  styles.menuBtn.display = "block";
}
