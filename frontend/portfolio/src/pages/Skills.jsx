import React from "react";
import '../styles/Skills.css';

function Skills() {
    const skillData = [
        {
            title: "Frontend",
            skills: [
                {
                    name: "HTML",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
                },
                {
                    name: "CSS",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
                },
                {
                    name: "JavaScript",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
                },
                {
                    name: "React JS",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
                },
                {
                    name: "Bootstrap",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
                },
                {
                    name: "Tailwind CSS",
                    icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
                },
                {
                    name: "Material UI",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
                },
            ]

        },
        {
            title: "Backend",
            skills: [
                {
                    name: "Node Js",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
                },
                {
                    name: "Express Js",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
                },
                {
                    name: "Python",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
                },
            ]
        },
        {
            title: "Databases",
            skills: [
                {
                    name: "MongoDB",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
                },
                {
                    name: "MySQL",
                    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
                },
            ]
        },
        {
            title: "Others",
            skills: [
                { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
                { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
                { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
                {
                    name: "Render",
                    icon: "https://avatars.githubusercontent.com/u/36424661?s=200&v=4",
                },
                {
                    name: "Vercel",
                    icon: "https://www.vectorlogo.zone/logos/vercel/vercel-icon.svg",
                },
            ]
        }
    ];

    return (

        <div className="Skills-section" id="skills">
            <div className="Skills-header">
                <h2>Skills</h2>
                <p>Here are some of my skills on which I have been working on <br /> for the past 2 years</p>
            </div>

            <div className="skills-container">
                {skillData.map((category, index) => (
                    <div className="skill-box" key={index}>
                        <h3>{category.title}</h3>
                        <hr></hr>
                        <div className="skill-list">
                            {category.skills.map((skill, i) => (
                                <div className="skill-item" key={i}>
                                    <img src={skill.icon} alt={skill.name} className="skill-icon" />
                                    <span>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Skills;