"use client";

export default function NameSection({
  nameSectionRef,
  subtitleRef,
  nameRef,
  barRef,
}) {
  return (
    <section ref={nameSectionRef} style={{ position: "relative" }}>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          marginTop: "-80px",
          position: "relative",
          zIndex: 2,
          background: "transparent",
        }}
      >
        <p
          ref={subtitleRef}
          style={{
            margin: "0 0 4px 24px",
            alignSelf: "flex-start",
            color: "rgba(255,255,255,0.45)",
            fontSize: "clamp(28px, 3.2vw, 42px)",
            fontStyle: "italic",
            fontWeight: 400,
            letterSpacing: "0.01em",
          }}
        >
          Full-Stack Developer
        </p>

        <h3
          ref={nameRef}
          style={{
            margin: 0,
            padding: "0 16px",
            color: "#fff",
            fontSize: "clamp(32px, 5.5vw, 76px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 0.9,
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            alignSelf: "flex-start",
            background: "transparent",
          }}
        >
          Muhammad Usman Sheikh
        </h3>

        <div
          ref={barRef}
          style={{
            marginTop: "12px",
            marginLeft: "10px",
            marginRight: "10px",
            height: "50px",
            width: "auto",
            alignSelf: "stretch",
            background: "linear-gradient(to right, #4ab8c1, #c8a96e, #c47d2e)",
          }}
        />
      </div>
    </section>
  );
}
