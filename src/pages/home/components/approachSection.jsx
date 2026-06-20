"use client";

const approachCards = [
  {
    index: "A.01",
    title: "Modern front-end",
    desc: "Next.js, React, strict TypeScript, clean architecture.",
  },
  {
    index: "A.02",
    title: "Animation & scroll",
    desc: "GSAP, ScrollTrigger, Lenis. Understated rhythm, never decorative.",
  },
  {
    index: "A.03",
    title: "Editorial design",
    desc: "Typography, composition, hierarchy. The text does the work.",
  },
  {
    index: "A.04",
    title: "SEO & performance",
    desc: "Core Web Vitals, structured data, Lighthouse 95+ target.",
  },
];

export default function ApproachSection({
  approachSectionRef,
  approachParaRef,
  approachLabelRef,
  approachCardRefs,
}) {
  return (
    <section
      ref={approachSectionRef}
      style={{
        background: "#0a0a0a",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "100px 60px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: "60px",
          alignItems: "start",
        }}
      >
        {/* Left — statement paragraph */}
        <p
          ref={approachParaRef}
          style={{
            marginTop: "50px",
            maxWidth: "520px",
            color: "#fff",
            fontSize: "clamp(20px, 2vw, 28px)",
            fontWeight: 400,
            lineHeight: 1.45,
            letterSpacing: "-0.01em",
          }}
        >
          I work alone, from start to finish, for a small number of projects per
          year. Each site is designed as a specific object: typographic
          animation at the service of performance, readability, details — no
          imported system, no UI kit — each line is written for the project
          which occupies me.
        </p>

        {/* Right — label + skills grid */}
        <div>
          <p
            ref={approachLabelRef}
            style={{
              margin: "0 0 24px 0",
              color: "rgba(255,255,255,0.45)",
              fontSize: "14px",
              fontFamily: "monospace",
              letterSpacing: "0.05em",
            }}
          >
            02/06
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              borderTop: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {approachCards.map((card, i) => (
              <div
                key={card.index}
                ref={(el) => (approachCardRefs.current[i] = el)}
                style={{
                  padding: "32px 28px",
                  borderRight:
                    i % 2 === 0 ? "1px solid rgba(255,255,255,0.1)" : "none",
                  borderBottom:
                    i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none",
                }}
              >
                <p
                  style={{
                    margin: "0 0 12px 0",
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "13px",
                    fontFamily: "monospace",
                    letterSpacing: "0.05em",
                  }}
                >
                  {card.index}
                </p>
                <h4
                  style={{
                    margin: "0 0 16px 0",
                    color: "#fff",
                    fontSize: "clamp(24px, 2.6vw, 34px)",
                    fontWeight: 400,
                    letterSpacing: "-0.01em",
                    lineHeight: 1.1,
                  }}
                >
                  {card.title}
                </h4>
                <p
                  style={{
                    margin: 0,
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "15px",
                    lineHeight: 1.5,
                    maxWidth: "260px",
                  }}
                >
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
