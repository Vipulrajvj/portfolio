"use client";

import { useEffect, useRef, useState } from "react";

// Scrolling the home page moves play down the pitch, one phase per section. At the end the ball
// leaves the side pitch and is shot at the "Email me" button (id="email-me").
const sections = ["intro", "experience", "skills", "work", "contact"];

// A 4-3-3 playing downwards, in the same direction as the page.
const lines = [
  { y: 20, xs: [50] },
  { y: 44, xs: [17, 39, 61, 83] },
  { y: 78, xs: [27, 50, 73] },
  { y: 114, xs: [23, 50, 77] },
];
const ballAt = [31, 56, 90, 126, 126];
const WAIT = 500; // lets the scroll settle before the shot
const FLIGHT = 900;

export default function PitchTracker() {
  const [stage, setStage] = useState(0);
  const pitchBall = useRef<SVGCircleElement>(null);
  const shotBall = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      // The last section is too short to reach the middle of the screen, so the end of the page counts.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = 0;
      sections.forEach((id, i) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= window.innerHeight / 2) current = i;
      });
      setStage(atEnd ? sections.length - 1 : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scored = stage === sections.length - 1;

  // The shot. When it lands, data-goal pops up the GOAL! badge and shakes the button (see globals.css).
  useEffect(() => {
    const ball = shotBall.current;
    if (!scored || !ball) return;
    let frame = 0;
    let start = 0;
    const fly = (now: number) => {
      start ||= now + WAIT;
      const t = Math.min(Math.max((now - start) / FLIGHT, 0), 1);
      // Read on every frame, as the page may still be moving.
      const from = pitchBall.current?.getBoundingClientRect();
      const to = document.getElementById("email-me")?.getBoundingClientRect();
      if (!to) return;
      // The side pitch is hidden on small screens, so the ball comes in from the right edge there.
      const x0 = from?.width ? from.x + from.width / 2 : window.innerWidth + 20;
      const y0 = from?.width ? from.y + from.height / 2 : window.innerHeight * 0.45;
      const x = x0 + (to.x + to.width / 2 - x0) * t;
      const y = y0 + (to.y + to.height / 2 - y0) * t - Math.sin(Math.PI * t) * 160;
      ball.style.opacity = now < start ? "0" : "1";
      ball.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${t * 720}deg) scale(${0.35 + 0.65 * t})`;
      if (t < 1) frame = requestAnimationFrame(fly);
      else {
        ball.style.opacity = "0";
        document.documentElement.setAttribute("data-goal", "");
      }
    };
    frame = requestAnimationFrame(fly);
    return () => {
      cancelAnimationFrame(frame);
      ball.style.opacity = "0";
      document.documentElement.removeAttribute("data-goal");
    };
  }, [scored]);

  return (
    <>
    <div ref={shotBall} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30 opacity-0 transition-opacity duration-300">
      <svg viewBox="-12 -12 24 24" className="size-9 drop-shadow-[0_0_8px_#4c8dff]">
        <circle r="11" fill="#fff" stroke="#0a0a0b" />
        <path d="M0-4.5L4.3-1.4 2.6 3.6H-2.6L-4.3-1.4Z M0-4.5V-11 M4.3-1.4L10.5-3.4 M2.6 3.6L6.5 9 M-2.6 3.6L-6.5 9 M-4.3-1.4L-10.5-3.4" fill="#0a0a0b" stroke="#0a0a0b" />
      </svg>
    </div>
    <div aria-hidden="true" className="pointer-events-none fixed right-[max(1rem,calc(50vw-41rem))] top-1/2 z-10 hidden w-28 -translate-y-1/2 xl:block 2xl:right-[calc(50vw-44rem)] 2xl:w-36">
      <svg viewBox="0 6 100 154" className="w-full">
        <g fill="none" stroke="#4c8dff" strokeOpacity="0.45">
          <rect x="4" y="10" width="92" height="140" rx="2" fill="#03469433" />
          <path d="M4 80H96 M28 10V32H72V10 M28 150V128H72V150" />
          <circle cx="50" cy="80" r="13" />
          <path d="M38 150V157H62V150" />
        </g>
        {lines.map((line, i) =>
          line.xs.map((x) => (
            <circle
              key={`${i}-${x}`}
              cx={x}
              cy={line.y}
              r={i === stage ? 5.5 : 3.5}
              fill={i === stage || scored ? "#4c8dff" : i < stage ? "#2f5fb3" : "#3f3f46"}
              className="transition-all duration-500"
              style={i === stage ? { filter: "drop-shadow(0 0 4px #4c8dff)" } : undefined}
            />
          )),
        )}
        {/* disappears from the pitch at the moment the shot leaves it */}
        <circle ref={pitchBall} cx="50" cy="0" r="3" fill="#fff" style={{ transform: `translateY(${ballAt[stage]}px)`, opacity: scored ? 0 : 1, transition: `transform 0.7s ease-out, opacity 0s ${scored ? WAIT : 0}ms` }} />
      </svg>
    </div>
    </>
  );
}
