import { useCallback, useEffect, useMemo, useRef, useState, memo } from "react";
import "../styles/LogoLoop.css";

const ANIMATION_CONFIG = {
  SMOOTH_TAU: 0.25,
  MIN_COPIES: 2,
  COPY_HEADROOM: 2
};

const toCssLength = value =>
  typeof value === "number" ? `${value}px` : value;

/* ---------------- Resize Observer ---------------- */
const useResizeObserver = (callback, refs) => {
  useEffect(() => {
    if (!window.ResizeObserver) {
      window.addEventListener("resize", callback);
      callback();
      return () => window.removeEventListener("resize", callback);
    }

    const observers = refs.map(ref => {
      if (!ref.current) return null;
      const observer = new ResizeObserver(callback);
      observer.observe(ref.current);
      return observer;
    });

    callback();
    return () => observers.forEach(o => o?.disconnect());
  }, [callback, refs]);
};

/* ---------------- Animation Loop ---------------- */
const useAnimationLoop = (
  trackRef,
  speed,
  size,
  isHovered,
  hoverSpeed,
  isVertical
) => {
  const raf = useRef();
  const last = useRef(null);
  const offset = useRef(0);
  const velocity = useRef(0);

  // ✅ NORMALIZE hoverSpeed (CRITICAL FIX)
  const safeHoverSpeed = hoverSpeed ?? null;

  useEffect(() => {
    if (!trackRef.current || size <= 0) return;

    const animate = time => {
      if (last.current === null) last.current = time;
      const delta = (time - last.current) / 1000;
      last.current = time;

      const target =
        isHovered && safeHoverSpeed !== null
          ? safeHoverSpeed
          : speed;

      velocity.current +=
        (target - velocity.current) *
        (1 - Math.exp(-delta / ANIMATION_CONFIG.SMOOTH_TAU));

      offset.current = (offset.current + velocity.current * delta) % size;
      if (offset.current < 0) offset.current += size;

      trackRef.current.style.transform = isVertical
        ? `translateY(${-offset.current}px)`
        : `translateX(${-offset.current}px)`;

      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [speed, size, isHovered, safeHoverSpeed, isVertical]);
};

/* ---------------- LogoLoop Component ---------------- */
const LogoLoop = memo(
  ({
    logos,
    speed = 70,
    direction = "left",
    width = "100%",
    logoHeight = 40,
    gap = 36,
    pauseOnHover,
    hoverSpeed,
    fadeOut,
    fadeOutColor,
    scaleOnHover,
    ariaLabel,
    className,
    style
  }) => {
    const containerRef = useRef(null);
    const trackRef = useRef(null);
    const seqRef = useRef(null);

    const [seqSize, setSeqSize] = useState(0);
    const [copies, setCopies] = useState(ANIMATION_CONFIG.MIN_COPIES);
    const [hovered, setHovered] = useState(false);

    const isVertical = direction === "up" || direction === "down";
    const finalSpeed =
      direction === "right" || direction === "down" ? -speed : speed;

    const update = useCallback(() => {
      if (!seqRef.current || !containerRef.current) return;

      const seqRect = seqRef.current.getBoundingClientRect();
      const size = isVertical ? seqRect.height : seqRect.width;
      if (!size) return;

      const view = isVertical
        ? containerRef.current.clientHeight
        : containerRef.current.clientWidth;

      setSeqSize(size);
      setCopies(
        Math.max(
          ANIMATION_CONFIG.MIN_COPIES,
          Math.ceil(view / size) + ANIMATION_CONFIG.COPY_HEADROOM
        )
      );
    }, [isVertical]);

    useResizeObserver(update, [containerRef, seqRef]);
    useAnimationLoop(trackRef, finalSpeed, seqSize, hovered, hoverSpeed, isVertical);

    const cssVars = {
      "--logoloop-gap": `${gap}px`,
      "--logoloop-logoHeight": `${logoHeight}px`,
      ...(fadeOutColor && { "--logoloop-fadeColor": fadeOutColor })
    };

    return (
      <>
        <div
          ref={containerRef}
          className={[
            "logoloop",
            isVertical ? "logoloop--vertical" : "logoloop--horizontal",
            fadeOut && "logoloop--fade",
            scaleOnHover && "logoloop--scale-hover",
            className
          ]
            .filter(Boolean)
            .join(" ")}
          style={{ width: toCssLength(width), ...cssVars, ...style }}
          role="region"
          aria-label={ariaLabel}
        >
          <div
            ref={trackRef}
            className="logoloop__track"
            onMouseEnter={() => pauseOnHover && setHovered(true)}
            onMouseLeave={() => pauseOnHover && setHovered(false)}
          >
            {Array.from({ length: copies }).map((_, i) => (
              <ul
                className="logoloop__list"
                key={i}
                ref={i === 0 ? seqRef : null}
              >
                {logos.map((item, idx) => (
                  <li className="logoloop__item" key={`${i}-${idx}`}>
                    <span className="logoloop__node">{item.node}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </>
    );

  }
);

LogoLoop.displayName = "LogoLoop";
export default LogoLoop;
