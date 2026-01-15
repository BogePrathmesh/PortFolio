import React from "react";
import "../styles/Education.css";

function Education() {
    return (
        <section className="education-section" id="education">
            <div className="education-header">
                <h2>Education</h2>
                <p>
                    My academic journey represented as a timeline of growth and learning.
                </p>
            </div>

            <div className="timeline">
                {/* Timeline Item 1 */}
                <div className="timeline-item">
                    <span className="timeline-dot"></span>

                    <div className="education-card">
                        <h3>
                            BRACT's Vishwakarma Institute of Information Technology, Pune
                        </h3>
                        <p className="degree">
                            Bachelor of Technology – Information Technology
                        </p>
                        <p className="duration">Aug 2024 – June 2027</p>

                        <p className="description">
                            Gained a strong foundation in computer science concepts through academic
                            coursework and practical learning, focusing on problem-solving and
                            application-based development.
                        </p>
                    </div>
                </div>

                {/* Timeline Item 2 */}
                <div className="timeline-item">
                    <span className="timeline-dot"></span>

                    <div className="education-card">
                        <h3>All india shri shivaji memorial society's polytechnic pune</h3>
                        <p className="degree">Diploma in Computer Engineering</p>
                        <p className="duration">2021 – 2024</p>

                        <p className="description">
                            Built strong fundamentals in programming, databases, and software
                            development. Completed academic projects and technical coursework.
                        </p>
                    </div>
                </div>

                {/* Timeline Item 2 */}
                <div className="timeline-item">
                    <span className="timeline-dot"></span>

                    <div className="education-card">
                        <h3>Shri sayajinath maharaj vidyalaya</h3>
                        <p className="degree">10th SSC</p>
                        <p className="duration">2020-2021</p>

                        <p className="description">
                            Built strong fundamentals in programming, databases, and software
                            development. Completed academic projects and technical coursework.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Education;
