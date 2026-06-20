"use client";
import InvertButton from "./invertButton";
import GridDistortion from "./imageDistortion";

const paraLines = [
  "Freelance creative front-end developer.",
  "Bespoke websites, fluid animations,",
  "and polished interfaces designed",
  "like editorial pieces.",
];

export default function HeroTop({
  heroSectionRef,
  btn1Ref,
  btn2Ref,
  lineRefs,
}) {
  return (
    <section
      ref={heroSectionRef}
      style={{
        height: "100vh",
        background: "#0a0a0a",
        position: "relative",
      }}
    >
      {/* Two-column grid: image left, content right */}
      <div
        style={{
          height: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
        }}
      >
        {/* Left — image */}
        <div style={{ height: "100%", width: "80%", overflow: "hidden" }}>
          <div style={{ height: "100%", width: "100%" }}>
            <GridDistortion />
          </div>
        </div>

        {/* Right — buttons + paragraph */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            justifyContent: "flex-end",
            padding: "0 60px 160px 40px",
            gap: "32px",
          }}
        >
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div ref={btn1Ref}>
              <InvertButton label="View Projects →" variant="white" />
            </div>
            <div ref={btn2Ref}>
              <InvertButton label="Contact Me" variant="black" />
            </div>
          </div>

          <p style={{ margin: 0, textAlign: "right", maxWidth: "500px" }}>
            {paraLines.map((line, i) => (
              <span key={i} style={{ display: "block", overflow: "hidden" }}>
                <span
                  ref={(el) => (lineRefs.current[i] = el)}
                  style={{
                    display: "block",
                    color: "#fff",
                    fontSize: "clamp(18px, 2.4vw, 28px)",
                    fontWeight: 400,
                    lineHeight: 1.45,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
