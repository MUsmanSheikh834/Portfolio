// InvertButton.jsx
import { useRef } from "react";
import gsap from "gsap";

// variant: "black" | "white"
// shape: "rectangle" | "pill" | "circle"
export default function InvertButton({
  label = "Explore",
  variant = "black",
  shape = "rectangle",
}) {
  const fillRef = useRef(null);
  const tweenRef = useRef(null);

  const isBlack = variant === "black";

  const handleEnter = () => {
    if (tweenRef.current) tweenRef.current.kill();
    tweenRef.current = gsap.to(fillRef.current, {
      clipPath: "circle(150% at 0% 0%)",
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    if (tweenRef.current) tweenRef.current.kill();
    tweenRef.current = gsap.to(fillRef.current, {
      clipPath: "circle(0% at 0% 0%)",
      duration: 0.2,
      ease: "power3.in",
    });
  };

  // Shape → dimensions + border-radius mapping
  const shapeStyles = {
    rectangle: { width: 180, height: 52, borderRadius: 4 },
    pill: { width: 180, height: 52, borderRadius: 9999 },
    circle: { width: 52, height: 52, borderRadius: "50%" },
  };

  const { width, height, borderRadius } =
    shapeStyles[shape] || shapeStyles.rectangle;

  const isCircle = shape === "circle";

  const base = {
    position: "relative",
    width,
    height,
    borderRadius,
    overflow: "hidden",
    cursor: "pointer",
    border: isCircle ? "1px solid rgba(255,255,255,0.18)" : "1.5px solid #fff",
    background: isCircle ? "transparent" : isBlack ? "#111" : "#fff",
  };

  const layerBase = {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: isCircle ? 18 : 13,
    fontWeight: isCircle ? 700 : 500,
    letterSpacing: "0.1em",
    pointerEvents: "none",
    textAlign: "center",
    padding: "0 8px",
  };

  return (
    <div style={base} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      {/* Layer 1 — base color (always visible underneath) */}
      <div style={{ ...layerBase, color: isBlack ? "#fff" : "#111" }}>
        {label}
      </div>

      {/* Layer 2 — inverted color, revealed by clip-path from top-left */}
      <div
        ref={fillRef}
        style={{
          ...layerBase,
          background: isBlack ? "#fff" : "#111",
          color: isBlack ? "#111" : "#fff",
          clipPath: "circle(0% at 0% 0%)", // starts hidden
        }}
      >
        {label}
      </div>
    </div>
  );
}
