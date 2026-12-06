import { useEffect, useState } from "react";

// Types the name out once per page load (first visit and every refresh), with a
// blinking cursor. Coming back from an article doesn't replay it.
let typedThisLoad = false;

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export default function TypedName({ text, speed = 95, delay = 350, cursorFor = 3000 }) {
  const skip = typedThisLoad || prefersReducedMotion();
  const [count, setCount] = useState(skip ? text.length : 0);
  const [cursorGone, setCursorGone] = useState(skip);
  const done = count >= text.length;

  // Once the name is typed, let the cursor blink a few times, then fade it out.
  useEffect(() => {
    if (!done || cursorGone) return;
    const t = setTimeout(() => setCursorGone(true), cursorFor);
    return () => clearTimeout(t);
  }, [done, cursorGone, cursorFor]);

  useEffect(() => {
    if (skip) return;
    let i = 0;
    let timer = setTimeout(function tick() {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(tick, speed);
      else typedThisLoad = true;
    }, delay);
    return () => clearTimeout(timer);
  }, [skip, text, speed, delay]);

  return (
    <h1 className="hero-name">
      {/* Screen readers get the whole name at once; the animation is visual only. */}
      <span className="sr-only">{text}</span>
      <span className="typed" aria-hidden="true">
        {/* Invisible full name holds the space so nothing below jumps while typing. */}
        <span className="typed-ghost">{text}</span>
        <span className="typed-live">
          {text.slice(0, count)}
          <span className={cursorGone ? "type-cursor gone" : "type-cursor"} />
        </span>
      </span>
    </h1>
  );
}
