import "./App.css";
import { useState, useEffect } from "react";
import AboutMe from "./pages/aboutme";
import Homecomponent from "./pages/Home.jsx";
import WelcomeOverlay from "./pages/WelcomeOverlay.jsx";
import TechStackLoop from "./pages/TechLoop.jsx";
import Project from "./pages/Project.jsx";
import Skills from "./pages/Skills.jsx";
import Education from "./pages/Eduction.jsx";
import Footer from "./pages/Footer.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem("visited");

    if (!hasVisited) {
      setShowWelcome(true);
      localStorage.setItem("visited", "true");
    }
  }, []);

  return (
    <>
      {showWelcome ? (
        <WelcomeOverlay onFinish={() => setShowWelcome(false)} />
      ) : (
        <>
          <AboutMe />
          <Homecomponent />
          <TechStackLoop/>
          <hr></hr>
          <Project/>
          <hr></hr>
          <Skills/>
          <hr></hr>
          <Education/>
          <hr></hr>
          <Contact/>
          <Footer/>
        </>
      )}
    </>
  );
}

export default App;
