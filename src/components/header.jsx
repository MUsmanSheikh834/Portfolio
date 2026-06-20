"use client";
import { useEffect, useRef, useState } from "react";

const navLinks = ["Home", "Projects", "Services", "About", "Contact"];

export default function Header() {
  const [state, setState] = useState("top"); // "top" | "visible" | "hidden"
  const [borderFlash, setBorderFlash] = useState(false);
  const lastY = useRef(0);
  const flashTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY.current;

      if (y <= 4) {
        setState("top");
        setBorderFlash(true);
        clearTimeout(flashTimer.current);
        flashTimer.current = setTimeout(() => setBorderFlash(false), 700);
      } else {
        setState(goingDown ? "hidden" : "visible");
      }

      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        height: "64px",
        background: state === "top" ? "transparent" : "rgba(10,10,10,0.82)",
        backdropFilter: state !== "top" ? "blur(12px)" : "none",
        WebkitBackdropFilter: state !== "top" ? "blur(12px)" : "none",
        borderBottom: `1px solid ${borderFlash ? "rgba(255,255,255,0.3)" : state === "top" ? "transparent" : "rgba(255,255,255,0.08)"}`,
        transform: state === "hidden" ? "translateY(-100%)" : "translateY(0)",
        transition:
          "transform 0.35s cubic-bezier(0.4,0,0.2,1), background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease",
      }}
    >
      <span
        style={{
          color: "#fff",
          fontWeight: 600,
          fontSize: "15px",
          letterSpacing: "0.01em",
        }}
      >
        Muhammad Usman Sheikh
      </span>

      <nav style={{ display: "flex", gap: "36px", alignItems: "center" }}>
        {navLinks.map((link, i) => (
          <a
            key={link}
            href="#"
            style={{
              fontSize: "14px",
              color: i === 0 ? "#fff" : "rgba(255,255,255,0.7)",
              textDecoration: "none",
              letterSpacing: "0.02em",
              position: "relative",
              paddingBottom: "2px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => {
              if (i !== 0)
                e.currentTarget.style.color = "rgba(255,255,255,0.7)";
            }}
          >
            {link}
            {i === 0 && (
              <span
                style={{
                  position: "absolute",
                  bottom: "-4px",
                  left: 0,
                  right: 0,
                  height: "1px",
                  background: "#fff",
                  display: "block",
                }}
              />
            )}
          </a>
        ))}
      </nav>
    </header>
  );
}
