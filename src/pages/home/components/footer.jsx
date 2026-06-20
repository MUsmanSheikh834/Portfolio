"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  "Home",
  "Projects",
  "Services",
  "About",
  "Contact",
  "Legal notice",
];
const contactLinks = [
  { label: "Usheikh834@gmail.com", href: "mailto:lucas@fyconic.fr" },
  { label: "LinkedIn", href: "www.linkedin.com/in/usman-sheikh-063a00226" },
  { label: "GitHub", href: "https://github.com/MUsmanSheikh834" },
];

export default function Footer() {
  const footerRef = useRef(null);
  const colRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(colRefs.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 92%",
        },
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const col = (i, children) => (
    <div ref={(el) => (colRefs.current[i] = el)}>{children}</div>
  );

  return (
    <footer
      ref={footerRef}
      style={{
        backgroundColor: "#0d0d0d",
        borderTop: "0.5px solid #222",
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        padding: "48px 40px 52px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* Col 1 — Brand */}
        {col(
          0,
          <>
            <p
              style={{
                fontSize: "15px",
                fontWeight: "700",
                color: "#fff",
                margin: "0 0 16px",
                letterSpacing: "-0.01em",
              }}
            >
              Muhammad Usman Sheikh
            </p>
            <p
              style={{
                fontSize: "15px",
                color: "#ffffff",
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              Creative Front-End Developer
              <br />
              freelance
            </p>
          </>,
        )}

        {/* Col 2 — Navigation */}
        {col(
          1,
          <>
            <p style={labelStyle}>Navigation</p>
            <nav>
              {navLinks.map((link) => (
                <a key={link} href="#" style={linkStyle}>
                  {link}
                </a>
              ))}
            </nav>
          </>,
        )}

        {/* Col 3 — Contact */}
        {col(
          2,
          <>
            <p style={labelStyle}>Contact</p>
            <div>
              {contactLinks.map(({ label, href }) => (
                <a key={label} href={href} style={linkStyle}>
                  {label}
                </a>
              ))}
            </div>
          </>,
        )}

        {/* Col 4 — Meta */}
        {col(
          3,
          <>
            <p
              style={{
                fontSize: "15px",
                color: "#555",
                margin: "0 0 10px",
                letterSpacing: "0.01em",
              }}
            >
              © 2026 · Clermont-Ferrand
            </p>
            <p
              style={{
                fontSize: "15px",
                color: "#444",
                margin: 0,
                letterSpacing: "0.01em",
              }}
            >
              Designed & built in-house
            </p>
          </>,
        )}
      </div>
    </footer>
  );
}

const labelStyle = {
  fontSize: "15px",
  color: "#444",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  margin: "0 0 20px",
};

const linkStyle = {
  display: "block",
  fontSize: "15px",
  color: "#ccc",
  textDecoration: "none",
  marginBottom: "12px",
  letterSpacing: "-0.01em",
  transition: "color 0.2s ease",
};
