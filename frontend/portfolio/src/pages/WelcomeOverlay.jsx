import SplitText from "./SplitText";
import "../styles/WelcomeOverlay.css";

export default function WelcomeOverlay({ onFinish }) {
  return (
    <div className="welcome-overlay">
      <SplitText
        text="CRAFTED BY PRATHMESH"
        tag="h1"
        className="welcome-text"
        delay={80}
        duration={0.6}
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        onLetterAnimationComplete={onFinish}
      />
    </div>
  );
}
