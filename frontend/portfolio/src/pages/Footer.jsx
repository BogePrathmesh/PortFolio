import React from "react";

import {
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h3 className="footer-name">Prathmesh Boge</h3>

      <div className="footer-links">
        <a href="#home">About</a>
        <a href="#skills">Skills</a>

        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
      </div>

      <div className="footer-icons">
        <a
          href="https://www.linkedin.com/in/prathmesh-boge-380787257/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedinIn />
        </a>

        <a
          href="https://leetcode.com/u/Prathmesh_Boge/"
          target="_blank"
          rel="noreferrer"
        >
          <SiLeetcode />
        </a>

        <a
          href="https://github.com/BogePrathmesh"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="mailto:bogeprathmesh@gmail.com"
          onClick={(e) => {
            if (!/Mobi|Android/i.test(navigator.userAgent)) {
              e.preventDefault();
              window.open(
                "https://mail.google.com/mail/?view=cm&fs=1&to=bogeprathmesh@gmail.com",
                "_blank"
              );
            }
          }}
        >
          <FaEnvelope />
        </a>



      </div>

      <p className="footer-copy">
        © Prathmesh Boge. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
