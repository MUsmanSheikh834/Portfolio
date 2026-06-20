"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroTop from "./heroTop";
import NameSection from "./nameSection";
import PhilosophySection from "./philosophySection";
import ApproachSection from "./approachSection";
import ProjectsSection from "./projectsSection";
import ServicesSection from "./serviceSection";
import ContactSection from "./contactConnection";
import Footer from "./footer"

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  // ── Hero top refs ──
  const heroSectionRef = useRef(null);
  const btn1Ref = useRef(null);
  const btn2Ref = useRef(null);
  const lineRefs = useRef([]);

  // ── Name section refs ──
  const nameSectionRef = useRef(null);
  const subtitleRef = useRef(null);
  const nameRef = useRef(null);
  const barRef = useRef(null);

  // ── Philosophy section refs ──
  const philosophySectionRef = useRef(null);
  const philosophyHeadingRef = useRef(null);
  const philosophyTextRef = useRef(null);

  // ── Approach/skills section refs ──
  const approachSectionRef = useRef(null);
  const approachParaRef = useRef(null);
  const approachLabelRef = useRef(null);
  const approachCardRefs = useRef([]);

  // ── Projects section refs ──
  const projectsSectionRef = useRef(null);
  const projectsLabelRef = useRef(null);
  const projectsHeadingRef = useRef(null);
  const projectsTextRef = useRef(null);
  const projectsBtnPrevRef = useRef(null);
  const projectsBtnNextRef = useRef(null);

  useEffect(() => {
    // Entrance: buttons + paragraph lines (on page load)
    const all = [btn1Ref.current, btn2Ref.current, ...lineRefs.current].filter(
      Boolean,
    );

    gsap.set(all, { y: 40, opacity: 0 });
    gsap.to(all, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.1,
      delay: 0.2,
    });

    // Scroll: name block slides in from the left as its section enters, reverses on scroll back up
    const nameEls = [
      subtitleRef.current,
      nameRef.current,
      barRef.current,
    ].filter(Boolean);

    gsap.set(nameEls, { x: -120, opacity: 0 });

    ScrollTrigger.create({
      trigger: nameSectionRef.current,
      start: "top 70%",
      onEnter: () => {
        gsap.to(nameEls, {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
        });
      },
      onLeaveBack: () => {
        gsap.to(nameEls, {
          x: -120,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    // Scroll: philosophy heading + text fade/rise in, reverses on scroll back up
    const philosophyEls = [
      philosophyHeadingRef.current,
      philosophyTextRef.current,
    ].filter(Boolean);

    gsap.set(philosophyEls, { y: 60, opacity: 0 });

    ScrollTrigger.create({
      trigger: philosophySectionRef.current,
      start: "top 75%",
      onEnter: () => {
        gsap.to(philosophyEls, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
        });
      },
      onLeaveBack: () => {
        gsap.to(philosophyEls, {
          y: 60,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    // Scroll: approach/skills section rises in from the bottom, reverses on scroll back up
    const approachEls = [
      approachParaRef.current,
      approachLabelRef.current,
      ...approachCardRefs.current,
    ].filter(Boolean);

    gsap.set(approachEls, { y: 80, opacity: 0 });

    ScrollTrigger.create({
      trigger: approachSectionRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(approachEls, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
        });
      },
      onLeaveBack: () => {
        gsap.to(approachEls, {
          y: 80,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    // Scroll: projects section rises in from the bottom, reverses on scroll back up
    const projectsEls = [
      projectsLabelRef.current,
      projectsHeadingRef.current,
      projectsTextRef.current,
      projectsBtnPrevRef.current,
      projectsBtnNextRef.current,
    ].filter(Boolean);

    gsap.set(projectsEls, { y: 80, opacity: 0 });

    ScrollTrigger.create({
      trigger: projectsSectionRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(projectsEls, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
        });
      },
      onLeaveBack: () => {
        gsap.to(projectsEls, {
          y: 80,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <>
      <HeroTop
        heroSectionRef={heroSectionRef}
        btn1Ref={btn1Ref}
        btn2Ref={btn2Ref}
        lineRefs={lineRefs}
      />

      <NameSection
        nameSectionRef={nameSectionRef}
        subtitleRef={subtitleRef}
        nameRef={nameRef}
        barRef={barRef}
      />

      <PhilosophySection
        philosophySectionRef={philosophySectionRef}
        philosophyHeadingRef={philosophyHeadingRef}
        philosophyTextRef={philosophyTextRef}
      />

      <ApproachSection
        approachSectionRef={approachSectionRef}
        approachParaRef={approachParaRef}
        approachLabelRef={approachLabelRef}
        approachCardRefs={approachCardRefs}
      />

      <ProjectsSection
        projectsSectionRef={projectsSectionRef}
        projectsLabelRef={projectsLabelRef}
        projectsHeadingRef={projectsHeadingRef}
        projectsTextRef={projectsTextRef}
        projectsBtnPrevRef={projectsBtnPrevRef}
        projectsBtnNextRef={projectsBtnNextRef}
      />
      
      <ServicesSection/>
      
      <ContactSection/>

      <Footer/>
    </>
  );
}
