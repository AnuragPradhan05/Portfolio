import React, { useEffect, useRef } from "react";
import "../styles/Loader.css";

const name = "ANURAG PRADHAN";

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const markRef = useRef(null);
  const orbitRefs = useRef([]);
  const orbRefs = useRef([]);
  const particleLayerRef = useRef(null);
  const flashRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 600px)").matches;

    if (reduceMotion) {
      const timeout = window.setTimeout(() => onComplete?.(), 500);
      return () => window.clearTimeout(timeout);
    }

    if (isMobile) {
      loaderRef.current?.classList.add("mobile-loader");
      const timeout = window.setTimeout(() => onComplete?.(), 1160);
      return () => window.clearTimeout(timeout);
    }

    let timeline;
    let cancelled = false;

    import("animejs").then(({ createTimeline }) => {
      if (cancelled) return;

      timeline = createTimeline({
      defaults: {
        ease: "out(4)",
      },
      });
    timeline
      .set(loaderRef.current, { opacity: 1 })
      .add(markRef.current, {
        opacity: [0, 1],
        scale: [0.55, 1],
        y: [28, 0],
        duration: 700,
      }, 100)
      .add(markRef.current, {
        y: [0, -16, 0],
        duration: 620,
        ease: "out(3)",
      }, 550)
      .add(orbitRefs.current, {
        opacity: [0, 1],
        scale: [0.72, 1],
        duration: 850,
        delay: (element, index) => index * 120,
      }, 1050)
      .add(orbRefs.current, {
        opacity: [0, 1],
        scale: [0.5, 1],
        duration: 450,
      }, 1250);

    timeline
      .add(orbitRefs.current, {
        x: (element, index) => [0, index === 1 ? -18 : 14, index === 2 ? 17 : -12, index === 1 ? -34 : 30, index === 2 ? 38 : -30, index === 1 ? -62 : 54, index === 2 ? 68 : -56, 0],
        y: (element, index) => [0, index === 1 ? 12 : -10, index === 2 ? -14 : 9, index === 1 ? 25 : -22, index === 2 ? -28 : 23, index === 1 ? 46 : -40, index === 2 ? -50 : 43, 0],
        rotate: (element, index) => {
          const startingAngle = [-24, 35, 82][index];
          const sway = index === 1 ? -42 : 42;

          return [startingAngle, startingAngle + 10, startingAngle - 12, startingAngle + sway, startingAngle - sway, startingAngle + sway * 0.7, startingAngle];
        },
        duration: 4200,
        ease: "in(2)",
      }, 1250)
      .add(markRef.current, {
        rotate: [0, -0.8, 0.9, -1.1, 1, -1.4, 1.3, -1.8, 1.6, -2.2, 2, -2.8, 2.5, -3.4, 3, -4.2, 3.8, -5, 4.5, -6.2, 5.5, -7.5, 6.8, -9, 8, -11, 10, -13, 12, -16, 14, -19, 17, -23, 20, -28, 24, -34, 29, -42, 35, -52, 42, -64, 0],
        x: [0, -0.5, 0.5, -0.8, 0.7, -1, 1, -1.3, 1.2, -1.7, 1.5, -2.2, 2, -2.8, 2.5, -3.5, 3.2, -4.5, 4, -5.5, 5, -7, 6.5, -8.5, 8, -11, 10, -14, 13, -18, 16, -24, 21, -32, 27, -42, 34, -55, 42, -70, 0],
        y: [0, 0.4, -0.4, 0.7, -0.6, 0.9, -0.8, 1.2, -1, 1.5, -1.3, 1.9, -1.7, 2.4, -2, 3, -2.7, 3.8, -3.3, 4.8, -4.2, 6, -5.2, 7.5, -6.5, 9, -8, 11, -10, 14, -12, 18, -16, 24, -20, 32, -26, 42, -34, 55, -42, 68, 0],
        scale: [1, 1.002, 0.998, 1.003, 0.997, 1.004, 0.996, 1.005, 0.995, 1.007, 0.993, 1.009, 0.991, 1.012, 0.988, 1.015, 0.985, 1.02, 0.98, 1.025, 0.975, 1.03, 0.97, 1.04, 0.96, 1.05, 0.95, 1.06, 0.94, 1.08, 0.92, 1.1, 0.9, 1.13, 0.87, 1.16, 0.84, 1.2, 0.8, 1.25, 0.75, 1.3, 0.92],
        duration: 4200,
        ease: "linear",
      }, 1250)
      .add(orbRefs.current, {
        rotate: (element, index) => index === 1 ? -2400 : 2400,
        duration: 4200,
        ease: "in(3)",
      }, 1250);

    timeline
      .add(particleLayerRef.current?.querySelectorAll(".loader-particle"), {
        opacity: [0, 1, 0.8],
        scale: [0.2, 1, 0.55],
        x: (element, index) => {
          const angle = (index / 18) * Math.PI * 2;
          const radius = 150 + (index % 4) * 32;

          return [Math.cos(angle) * radius, 0];
        },
        y: (element, index) => {
          const angle = (index / 18) * Math.PI * 2;
          const radius = 150 + (index % 4) * 32;

          return [Math.sin(angle) * radius, 0];
        },
        duration: 1350,
        delay: (element, index) => (index % 6) * 22,
        ease: "in(3)",
      }, 4500)
      .add(markRef.current, {
        scale: [1, 0.92],
        duration: 180,
      }, 5600)
      .add(orbitRefs.current, {
        scale: [1, 1.7],
        opacity: [1, 0],
        duration: 520,
        ease: "out(3)",
      }, 5600)
      .add(markRef.current, {
        scale: [0.92, 3.8],
        opacity: [1, 0],
        duration: 550,
        ease: "in(4)",
      }, 5780)
      .add(flashRef.current, {
        opacity: [0, 0.9, 0],
        scale: [0.1, 1.4, 3.4],
        duration: 800,
        ease: "out(3)",
      }, 5630)
      .add(particleLayerRef.current?.querySelectorAll(".loader-particle"), {
        opacity: [0, 1, 0],
        scale: [0.3, 1, 0.2],
        x: (element, index) => Math.cos((index / 18) * Math.PI * 2) * (110 + (index % 4) * 34),
        y: (element, index) => Math.sin((index / 18) * Math.PI * 2) * (110 + (index % 4) * 34),
        duration: 850,
        delay: (element, index) => (index % 3) * 25,
        ease: "out(3)",
      }, 5650)
      .add(orbRefs.current, {
        scale: [1, 1.8],
        opacity: [1, 0],
        duration: 400,
        ease: "out(3)",
      }, 5650)
      .add(nameRef.current?.querySelectorAll(".loader-name-letter"), {
        opacity: [0, 1],
        y: [30, 0],
        filter: ["blur(8px)", "blur(0px)"],
        duration: 620,
        delay: (element, index) => index * 60,
      }, 6250)
      .add(loaderRef.current, {
        opacity: [1, 0],
        duration: 900,
        ease: "in(2)",
      }, 7800)
      .call(() => onComplete?.(), 8700);

    }).catch(() => onComplete?.());

    return () => {
      cancelled = true;
      timeline?.revert();
    };
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="cinematic-loader" role="status" aria-label="Loading portfolio">
      <p className="loader-caption">A PERSONAL PORTFOLIO</p>

      <div className="loader-stage" aria-hidden="true">
        <div className="loader-orbits">
          {[0, 1, 2].map((orbit) => (
            <div
              className={`loader-orbit loader-orbit-${orbit + 1}`}
              key={orbit}
              ref={(element) => { orbitRefs.current[orbit] = element; }}
            >
              <span
                className="loader-orb-path"
                ref={(element) => { orbRefs.current[orbit] = element; }}
              >
                <span className={`loader-orb loader-orb-${orbit + 1}`} />
              </span>
            </div>
          ))}
        </div>

        <span ref={markRef} className="loader-mark">A</span>
        <div ref={flashRef} className="loader-flash" />
        <div ref={particleLayerRef} className="loader-particles">
          {Array.from({ length: 18 }, (_, index) => (
            <span className="loader-particle" key={index} />
          ))}
        </div>

        <h1 ref={nameRef} className="loader-name" aria-label={name}>
          {name.split("").map((letter, index) => (
            <span className="loader-name-letter" key={`${letter}-${index}`}>
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </h1>
      </div>
    </div>
  );
}