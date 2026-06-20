"use client";
import { useRef } from "react";
import InvertButton from "./invertButton";

const projects = [
  {
    num: "01",
    category: "CUSTOMER / CREATIVE STUDIO",
    title: "Dexnill Productions",
    kind: "Custom-designed website",
    stack: "Next.js · GSAP · Lenis",
    year: "2025",
    thumb: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
  },
  {
    num: "02",
    category: "STUDY / ARCHITECTURE",
    title: "Kengo Kuma",
    kind: "Editorial concept",
    stack: "Next.js · GSAP",
    year: "2025",
    thumb: "linear-gradient(135deg, #4a2f1c 0%, #1a1208 100%)",
  },
  {
    num: "03",
    category: "STUDY / FASHION",
    title: "Jacquemus",
    kind: "Editorial concept",
    stack: "Next.js · GSAP",
    year: "2025",
    thumb: "linear-gradient(135deg, #e9e4d8 0%, #cfc8b5 100%)",
  },
  {
    num: "04",
    category: "CUSTOMER / PHOTOGRAPHY",
    title: "Studio Lumen",
    kind: "Portfolio website",
    stack: "Next.js · GSAP · Lenis",
    year: "2025",
    thumb: "linear-gradient(135deg, #1c2a2e 0%, #0a0f10 100%)",
  },
];

export default function ProjectsSection({
  projectsSectionRef,
  projectsLabelRef,
  projectsHeadingRef,
  projectsTextRef,
  projectsBtnPrevRef,
  projectsBtnNextRef,
}) {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild;
    const cardWidth = card ? card.getBoundingClientRect().width : 400;
    const gap = 32;
    track.scrollBy({ left: direction * (cardWidth + gap), behavior: "smooth" });
  };

  return (
    <section
      ref={projectsSectionRef}
      style={{
        background: "#0a0a0a",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "100px 0 100px 60px",
      }}
    >
      <p
        ref={projectsLabelRef}
        style={{
          margin: "0 0 16px 0",
          padding: "0 60px 0 0",
          color: "rgba(255,255,255,0.45)",
          fontSize: "14px",
          fontFamily: "monospace",
          letterSpacing: "0.05em",
        }}
      >
        03 / 06
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "start",
          padding: "0 60px 0 0",
        }}
      >
        <h2
          ref={projectsHeadingRef}
          style={{
            margin: 0,
            padding: "0 16px",
            color: "#fff",
            fontSize: "clamp(40px, 5.5vw, 72px)",
            fontWeight: 400,
            letterSpacing: "-0.01em",
            lineHeight: 1.05,
          }}
        >
          Projects Selected
        </h2>

        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          <p
            ref={projectsTextRef}
            style={{
              margin: 0,
              maxWidth: "560px",
              color: "rgba(255,255,255,0.85)",
              fontSize: "clamp(17px, 1.5vw, 21px)",
              fontWeight: 400,
              lineHeight: 1.6,
              letterSpacing: "-0.005em",
            }}
          >
            Four talking rooms — clients and personal studies included. Each is
            designed to fit the scale of detail typography as well as rhythm
            scrolling.
          </p>

          <div style={{ display: "flex", gap: "12px", flexShrink: 0 }}>
            <div ref={projectsBtnPrevRef} onClick={() => scrollByCard(-1)}>
              <InvertButton label="←" variant="black" shape="circle" />
            </div>
            <div ref={projectsBtnNextRef} onClick={() => scrollByCard(1)}>
              <InvertButton label="→" variant="black" shape="circle" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Horizontal scrolling project cards ── */}
      <div
        ref={trackRef}
        style={{
          display: "flex",
          gap: "32px",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          marginTop: "64px",
          paddingRight: "60px",
          paddingBottom: "8px",
          scrollbarWidth: "none",
        }}
      >
        {projects.map((project) => (
          <article
            key={project.num}
            style={{
              flex: "0 0 auto",
              width: "min(560px, 80vw)",
              scrollSnapAlign: "start",
            }}
          >
            {/* Thumbnail */}
            <div
              style={{
                width: "100%",
                aspectRatio: "16 / 10",
                background: project.thumb,
                borderRadius: "2px",
                overflow: "hidden",
              }}
            />

            {/* Meta row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "24px",
                color: "rgba(255,255,255,0.45)",
                fontSize: "13px",
                fontFamily: "monospace",
                letterSpacing: "0.05em",
              }}
            >
              <span>{project.num}</span>
              <span>{project.category}</span>
            </div>

            {/* Title */}
            <h3
              style={{
                margin: "16px 0 0 0",
                color: "#fff",
                fontSize: "clamp(32px, 3.6vw, 48px)",
                fontWeight: 400,
                letterSpacing: "-0.01em",
                lineHeight: 1.1,
              }}
            >
              {project.title}
            </h3>

            {/* Divider */}
            <div
              style={{
                marginTop: "28px",
                borderTop: "1px solid rgba(255,255,255,0.15)",
              }}
            />

            {/* Detail rows */}
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "13px",
                    fontFamily: "monospace",
                    letterSpacing: "0.05em",
                  }}
                >
                  KIND
                </span>
                <span style={{ color: "#fff", fontSize: "16px" }}>
                  {project.kind}
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "13px",
                    fontFamily: "monospace",
                    letterSpacing: "0.05em",
                  }}
                >
                  STACK
                </span>
                <span style={{ color: "#fff", fontSize: "16px" }}>
                  {project.stack}
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "13px",
                    fontFamily: "monospace",
                    letterSpacing: "0.05em",
                  }}
                >
                  YEAR
                </span>
                <span style={{ color: "#fff", fontSize: "16px" }}>
                  / {project.year}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
