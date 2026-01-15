import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const SplitText = ({
  text,
  className = "",
  delay = 80,
  duration = 0.6,
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  tag = "p",
  onLetterAnimationComplete
}) => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const letters = ref.current.querySelectorAll(".char");

      gsap.fromTo(
        letters,
        { ...from },
        {
          ...to,
          duration,
          stagger: delay / 1000,
          onComplete: () => {
            onLetterAnimationComplete?.();
          }
        }
      );
    },
    { scope: ref }
  );

  const Tag = tag;

  return (
    <Tag ref={ref} className={`split-parent ${className}`}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="char"
          style={{
            display: "inline-block",
            whiteSpace: char === " " ? "pre" : "normal"
          }}
        >
          {char}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
