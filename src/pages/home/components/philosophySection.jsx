"use client";

export default function PhilosophySection({
  philosophySectionRef,
  philosophyHeadingRef,
  philosophyTextRef,
}) {
  return (
    <section
      ref={philosophySectionRef}
      style={{
        background: "#0a0a0a",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "100px 60px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "start",
        }}
      >
        <h2
          ref={philosophyHeadingRef}
          style={{
            margin: 0,
            padding: "0 16px",
            color: "#fff",
            fontSize: "clamp(40px, 5vw, 68px)",
            fontWeight: 400,
            letterSpacing: "-0.01em",
            lineHeight: 1,
          }}
        >
          Philosophy
        </h2>

        <p
          ref={philosophyTextRef}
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
          I believe restraint is the mark of a well-considered site. Fewer
          effects, more intention: every line of code should serve readability,
          every animation should serve rhythm. Elegance comes from precision in
          the details, not from piling them on.
        </p>
      </div>
    </section>
  );
}
