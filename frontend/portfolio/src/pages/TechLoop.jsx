import LogoLoop from "../pages/LogoLoop"
import {
  SiC,
  SiCplusplus,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiGit,
  SiGithub,
  SiMongodb,
  SiMysql,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiReact
} from "react-icons/si";

const techLogos = [
  { node: <SiC />, title: "C" },
  { node: <SiCplusplus />, title: "C++" },
  { node: <SiPython />, title: "Python" },  
  { node: <SiNodedotjs />, title: "Node.js" },
  { node: <SiExpress />, title: "Express.js" },
  { node: <SiGit />, title: "Git" },
  { node: <SiGithub />, title: "GitHub" },
  { node: <SiMongodb />, title: "MongoDB / Mongoose" },
  { node: <SiMysql />, title: "SQL" },
  { node: <SiJavascript />, title: "JavaScript" },
  { node: <SiHtml5 />, title: "HTML5" },
  { node: <SiCss3 />, title: "CSS3" },
  { node: <SiTailwindcss />, title: "Tailwind CSS" },
  { node: <SiReact />, title: "React" }
];

export default function TechStackLoop() {
  return (
    <div style={{ height: "120px", overflow: "hidden" }}>
      <LogoLoop
        logos={techLogos}
        speed={70}
        direction="left"
        logoHeight={40}
        gap={36}
        pauseOnHover
        scaleOnHover
        fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Technology stack"
      />
    </div>
  );
}
