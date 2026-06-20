"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    code: "S.01",
    title: "Custom-designed websites",
    description:
      "A unique website, designed for your brand. From front-end management upon publication online.",
    features: [
      "Next.js + SCSS Modules",
      "Sober GSAP animations",
      "SEO & Core Web Vitals",
    ],
  },
  {
    code: "S.02",
    title: "Web animations & interactions",
    description:
      "Narrative scrolling, typographic reveals, smooth transitions. For existing or new sites.",
    features: [
      "GSAP ScrollTrigger",
      "Lenis smooth scroll",
      "Respect reduced motion",
    ],
  },
  {
    code: "S.03",
    title: "Front-end white-label",
    description:
      "I provide support to agencies and studios, under your name, on your deadlines.",
    features: [
      "React/Next integration",
      "Design system in place",
      "Code review",
    ],
  },
  {
    code: "S.04",
    title: "Technical & Performance SEO",
    description:
      "Audit and optimization of an existing website. Clear metrics, action items, prioritized.",
    features: [
      "Lighthouse & PageSpeed",
      "Structured data",
      "Recommendations written",
    ],
  },
];

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const breadcrumbRef = useRef(null);
  const headingRef = useRef(null);
  const descriptorRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const ease = "power3.out";
      // Replays every time the trigger enters; reverses when scrolling back up
      const toggleActions = "play none none reverse";

      gsap.from(breadcrumbRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions,
        },
        y: 18,
        opacity: 0,
        duration: 0.6,
        ease,
      });

      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions,
        },
        y: 48,
        opacity: 0,
        duration: 0.85,
        delay: 0.1,
        ease,
      });

      gsap.from(descriptorRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions,
        },
        y: 24,
        opacity: 0,
        duration: 0.75,
        delay: 0.2,
        ease,
      });

      gsap.from(gridRef.current, {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 90%",
          toggleActions,
        },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.7,
        delay: 0.1,
        ease,
      });

      gsap.from(cardRefs.current, {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 88%",
          toggleActions,
        },
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        delay: 0.25,
        ease,
      });

      gsap.from(footerRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          toggleActions,
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "#EBEBEB",
        minHeight: "100vh",
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top header row */}
      <div
        style={{
          padding: "28px 40px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <p
            ref={breadcrumbRef}
            style={{
              fontSize: "11px",
              color: "#888",
              letterSpacing: "0.04em",
              margin: "0 0 10px",
              textTransform: "lowercase",
            }}
          >
            04 / 06
          </p>
          <h1
            ref={headingRef}
            style={{
              fontSize: "clamp(42px, 6vw, 72px)",
              fontWeight: "300",
              color: "#1a1a1a",
              margin: 0,
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            Services
          </h1>
        </div>

        <p
          ref={descriptorRef}
          style={{
            fontSize: "13px",
            color: "#555",
            lineHeight: 1.65,
            maxWidth: "280px",
            marginTop: "4px",
            textAlign: "left",
          }}
        >
          Four clear formats, tailored to the scope of the project. Each quote
          is custom-made after an initial consultation exchange.
        </p>
      </div>

      {/* Services grid */}
      <div
        ref={gridRef}
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          borderTop: "0.5px solid #bbb",
          marginTop: "40px",
        }}
      >
        {services.map((service, index) => {
          const isRight = index % 2 === 1;
          const isBottom = index >= 2;
          return (
            <div
              key={service.code}
              ref={(el) => (cardRefs.current[index] = el)}
              style={{
                padding: "36px 40px 40px",
                borderRight: isRight ? "none" : "0.5px solid #bbb",
                borderBottom: isBottom ? "none" : "0.5px solid #bbb",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "baseline", gap: "12px" }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    color: "#888",
                    letterSpacing: "0.06em",
                    flexShrink: 0,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {service.code}
                </span>
                <h2
                  style={{
                    fontSize: "18px",
                    fontWeight: "400",
                    color: "#1a1a1a",
                    margin: 0,
                    letterSpacing: "-0.01em",
                    lineHeight: 1.2,
                  }}
                >
                  {service.title}
                </h2>
              </div>

              <p
                style={{
                  fontSize: "13px",
                  color: "#555",
                  lineHeight: 1.65,
                  margin: "4px 0 0",
                  maxWidth: "320px",
                }}
              >
                {service.description}
              </p>

              <ul
                style={{
                  listStyle: "none",
                  margin: "12px 0 0",
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "12px",
                      color: "#555",
                    }}
                  >
                    <span
                      style={{
                        width: "14px",
                        height: "0.5px",
                        backgroundColor: "#888",
                        flexShrink: 0,
                        display: "inline-block",
                      }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Bottom footer bar */}
      <div
        ref={footerRef}
        style={{
          borderTop: "0.5px solid #bbb",
          padding: "16px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p style={{ fontSize: "11px", color: "#888", margin: 0 }}>
          Ongoing maintenance and upgrades available monthly.
        </p>
        <a
          href="#"
          style={{
            fontSize: "11px",
            color: "#333",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            letterSpacing: "0.01em",
          }}
        >
          See the details of the services
          <span style={{ fontSize: "13px" }}>→</span>
        </a>
      </div>
    </section>
  );
}
