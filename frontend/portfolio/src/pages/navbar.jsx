import React, { useState } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="navbarcontainer">
            <div className="colorDesign" />

            <div className="title">
                <h3>It's me</h3>
            </div>

            {/* Hamburger Icon (mobile only) */}
            <div
                className={`hamburger ${menuOpen ? "active" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                <span></span>
                <span></span>
                <span></span>
            </div>


            <div className={`sectionnavbar ${menuOpen ? "open" : ""}`}>
                <a href="#home">About Me</a>
                <a href="#projects">Projects</a>
                <a href="#skills">Skills</a>
                <a href="#education">Education</a>
                <a href="#contact">Contact</a>
            </div>
        </div>
    );
}

export default Navbar;
