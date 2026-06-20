"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import InvertButton from "./invertButton";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef(null);
  const availableRef = useRef(null);
  const pageNumRef = useRef(null);
  const descriptorRef = useRef(null);
  const headingRef = useRef(null);
  const gradientRef = useRef(null);
  const emailLabelRef = useRef(null);
  const emailRef = useRef(null);
  const btnsRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const ease = "power3.out";
      const trigger = { trigger: sectionRef.current, start: "top 80%" };

      // Top meta row
      gsap.from(
        [availableRef.current, pageNumRef.current, descriptorRef.current],
        {
          scrollTrigger: trigger,
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease,
        },
      );

      // Giant heading
      gsap.from(headingRef.current, {
        scrollTrigger: trigger,
        y: 60,
        opacity: 0,
        duration: 1,
        delay: 0.15,
        ease,
      });

      // Gradient bar expands from left
      gsap.from(gradientRef.current, {
        scrollTrigger: trigger,
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        delay: 0.35,
        ease,
      });

      // Bottom row
      gsap.from([emailLabelRef.current, emailRef.current, btnsRef.current], {
        scrollTrigger: { trigger: gradientRef.current, start: "top 90%" },
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.2,
        ease,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "#0d0d0d",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        padding: "28px 0 0",
        overflow: "hidden",
      }}
    >
      {/* ── Top meta row ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          padding: "0 40px",
        }}
      >
        {/* Left: availability badge */}
        <div>
          <p
            ref={availableRef}
            style={{
              fontSize: "15px",
              color: "#4ade80",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              margin: "0 0 4px",
            }}
          >
            Available
          </p>
          <p
            ref={pageNumRef}
            style={{
              fontSize: "15px",
              color: "#555",
              letterSpacing: "0.06em",
              margin: 0,
            }}
          >
            2025-2026
          </p>
        </div>

        {/* Right: descriptor */}
        <p
          ref={descriptorRef}
          style={{
            fontSize: "20px",
            color: "#888",
            lineHeight: 1.75,
            maxWidth: "380px",
            textAlign: "right",
            margin: 0,
          }}
        >
          A project in progress, a rewrite to be planned, a mission as
          reinforcement for a studio — good projects are starting often through
          a short message.
        </p>
      </div>

      {/* ── Giant heading ── */}
      <div style={{ padding: "0 32px", marginTop: "auto" }}>
        <h1
          ref={headingRef}
          style={{
            fontSize: "clamp(36px, 6.5vw, 90px)",
            fontWeight: "800",
            color: "#ffffff",
            margin: "8px 0 0",
            letterSpacing: "-0.03em",
            lineHeight: 0.95,
            textTransform: "uppercase",
          }}
        >
          LET'S TALK ABOUT IT.
        </h1>
      </div>

      {/* ── Gradient divider ── */}
      <div
          ref={gradientRef}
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

      {/* ── Bottom row ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          padding: "24px 40px 36px",
        }}
      >
        {/* Left: email */}
        <div>
          <p
            ref={emailLabelRef}
            style={{
              fontSize: "10px",
              color: "#555",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              margin: "0 0 6px",
            }}
          >
            Mail directly
          </p>
          <a
            ref={emailRef}
            href="mailto:usheikh834@gmail.com"
            style={{
              fontSize: "15px",
              color: "#fff",
              textDecoration: "none",
              letterSpacing: "-0.01em",
              display: "block",
            }}
          >
            Usheikh834@gmail.com
          </a>
        </div>

        {/* Right: buttons */}
        <div
          ref={btnsRef}
          style={{ display: "flex", alignItems: "center", gap: "12px" }}
        >
          <InvertButton
            label="Start a project →"
            variant="white"
            shape="rectangle"
          />
          <InvertButton label="About" variant="black" shape="rectangle" />
        </div>
      </div>
    </section>
  );
}
