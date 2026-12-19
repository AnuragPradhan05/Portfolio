import React, { useEffect, useRef } from "react";
import { createTimeline } from "animejs";
import "../styles/Loader.css";

const name = "ANURAG PRADHAN";

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const windowRef = useRef(null);
  const nameRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      const timeout = window.setTimeout(() => onComplete?.(), 500);
      return () => window.clearTimeout(timeout);
    }

    const timeline = createTimeline({
      defaults: {
        ease: "out(4)",
      },
    });

    timeline
      .set(loaderRef.current, { opacity: 1 })
      .set(windowRef.current, {
        x: "-100vw",
        scale: 1,
        opacity: 1,
      })
      .add(captionRef.current, {
        opacity: [0, 1],
        duration: 700,
      })
      .add(windowRef.current, {
        x: ["-100vw", "0vw"],
        duration: 2200,
        ease: "out(3)",
      }, 300)
      .add(nameRef.current?.querySelectorAll(".loader-name-letter"), {
        opacity: [0, 1],
        y: [24, 0],
        duration: 550,
        delay: (element, index) => index * 105,
      }, 1050)
      .add(windowRef.current, {
        scale: [1, 1.08],
        duration: 900,
        ease: "out(2)",
      }, 3900)
      .add(windowRef.current, {
        scale: [1.08, 4.8],
        opacity: [1, 0],
        duration: 1150,
        ease: "in(5)",
      }, 5000)
      .add(loaderRef.current, {
        opacity: [1, 0],
        duration: 300,
      }, 5900)
      .call(() => onComplete?.(), 6200);

    return () => timeline.revert();
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="cinematic-loader" aria-label="Loading portfolio">
      <p ref={captionRef} className="loader-caption">
        Portfolio · 2026
      </p>

      <div ref={windowRef} className="loader-window">
        <h1 ref={nameRef} className="loader-name" aria-label={name}>
          {name.split("").map((letter, index) => (
            <span
              className="loader-name-letter"
              key={`${letter}-${index}`}
              aria-hidden="true"
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </h1>
      </div>
    </div>
  );
}