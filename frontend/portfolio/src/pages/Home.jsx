import React from "react";
import "../styles/Home.css";
import Button from '@mui/material/Button';
import Contact from "./Contact";


function Homecomponent() {
    return (
        <div className="home-main" id="home">
            <div className="left-part">
                <div className="intro-line">
                    <p>Hello!</p>
                    <h3 className="home-name">I'm PRATHMESH</h3>
                </div>
                

                <div className="developer-line">
                    <div className="line"></div>
                    <span className="role-text">Full Stack Developer</span>
                    <img src="/image1.png" alt="Star" className="star-icon" />
                </div>

                <div className="about-desc">
                    <p>
                        I'm a passionate <strong>Web Developer</strong> focused on turning ideas
                        into reliable, real-world web solutions with attention to detail and performance.
                    </p>
                </div>

                <div className="hero-points">
                    <ul>
                        <li>Develop secure REST APIs & backend systems</li>
                        <li>Optimize performance and database queries</li>
                    </ul>
                </div>

                <div className="hero-actions">
                    <Button
                        variant="contained"
                        onClick={()=>{
                            document.getElementById("contact")?.scrollIntoView({
                                behavior:"smooth",
                            });
                        }}
                        disableRipple
                        sx={{
                            mt: "3rem",
                            px: 4,
                            py: 1.5,
                            borderRadius: "2rem",
                            backgroundColor: "#000",
                            fontSize: "1rem",
                            color: "#fff",
                            textTransform: "none",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",

                            "&:hover": {
                                backgroundColor: "#111",
                                boxShadow: "0 10px 24px rgba(0,0,0,0.3)",
                            },

                            "&:focus": {
                                outline: "none",
                                boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
                            },

                            "&:active": {
                                transform: "scale(0.98)",
                            },
                        }}
                    >
                        Let's Talk
                    </Button>

                    <a href="/Prathmesh_Boge_Resume.pdf" target="_blank" download>
                        <Button
                            variant="outlined"
                            disableRipple
                            sx={{
                                mt: "3rem",
                                ml: "1rem",
                                px: 4,
                                py: 1.5,
                                fontSize: "1rem",
                                fontWeight: 600,
                                borderRadius: "2rem",

                                color: "#000",
                                border: "2px solid #000",
                                backgroundColor: "transparent",
                                textTransform: "none",

                                "&:hover": {
                                    backgroundColor: "rgba(0,0,0,0.05)",
                                    borderColor: "#000",
                                },

                                "&:focus": {
                                    outline: "none",
                                    boxShadow: "0 0 0 2px rgba(0,0,0,0.15)",
                                },

                                "&:active": {
                                    transform: "scale(0.98)",
                                },
                            }}
                        >
                            Download CV
                        </Button>
                    </a>


                </div>
            </div>

            <div className="right-part">
                <div className="image-wrapper">
                    <span className="orbit orbit-1"></span>
                    <span className="orbit orbit-2"></span>
                    <span className="orbit orbit-3"></span>

                    <img src="./image_copy.png" alt="Desk" className="DeskImage" />
                </div>
            </div>

        </div >
    );
}

export default Homecomponent;
