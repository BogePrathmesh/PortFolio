import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box"; // Added Box for better layout control
import "../styles/Project.css";

const projects = [
  {
    title: "KINNECT",
    image: "./Kinnect.png",
    duration: "Jan 2025 – Mar 2025",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    description:
      "KINNECT is a real-time communication platform enabling instant messaging and live updates using a scalable full-stack architecture.",
    live: "https://kinnet-1.onrender.com/",
    github: "https://github.com/BogePrathmesh/KINNET.git",
  },
  {
    title: "EASYSTAY",
    image: "./EasySaty.png",
    duration: "Apr 2025 – May 2025",
    tech: ["React", "Node.js", "MongoDB", "Mapbox", "JWT"],
    description:
      "A full-stack accommodation booking platform allowing users to create, discover, and manage property listings with secure authentication.",
    live: null,
    github: "https://github.com/BogePrathmesh/EASYSTAY.git",
  },
  {
    title: "AIGENT",
    image: "./aigent.png",
    duration: "Dec 2024 – Jan 2025",
    tech: ["Python", "OpenCV", "Machine Learning"],
    description:
      "AIGENT is a virtual assistant enabling AI-driven image generation, face detection, gesture recognition, and smart search.",
    live: null,
    github: "https://github.com/BogePrathmesh/AIGENT.git",
  },
];

function Project() {
  const [open, setOpen] = React.useState(false);
  const [activeProject, setActiveProject] = React.useState(null);

  const handleOpen = (project) => {
    setActiveProject(project);
    setOpen(true);
  };

  const handleClose = (e) => {
    // If handleClose is triggered by an event, stop it from bubbling
    if (e) e.stopPropagation();
    setOpen(false);
    setActiveProject(null);
  };

  return (
    <>
      <div className="Project-container" id="projects">
        <div className="Project-Header">
          <h2>Projects</h2>
          <p>My projects showcase the skills I have gained over the years.</p>
        </div>

        <div className="project-cards">
          {projects.map((project, index) => (
            <Card
              key={index}
              onClick={() => handleOpen(project)}
              sx={{
                cursor: "pointer",
                width: "100%",
                borderRadius: "16px",
                backgroundColor: "#f2f2f2",
                boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 18px 35px rgba(0,0,0,0.25)",
                },
              }}
            >
              <CardMedia
                sx={{ height: 200, borderRadius: "1rem" }}
                image={project.image}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" fontWeight={600}>
                  {project.title}
                </Typography>
                <Typography variant="body2" color="#555">
                  {project.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* ===== MODAL ===== */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="md"
        // This prevents the background page from shifting/glitching
        disableScrollLock={false} 
      >
        {activeProject && (
          <Box sx={{ position: "relative" }}>
            <IconButton
              onClick={handleClose}
              sx={{ 
                position: "absolute", 
                top: 12, 
                right: 12, 
                zIndex: 1, 
                backgroundColor: "rgba(255,255,255,0.7)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.9)" }
              }}
            >
              <CloseIcon />
            </IconButton>

            <CardMedia
              component="img"
              height="320"
              image={activeProject.image}
              alt={activeProject.title}
            />

            <CardContent sx={{ p: 4 }}>
              <Typography variant="h4" fontWeight={700}>
                {activeProject.title}
              </Typography>

              <Typography color="text.secondary" sx={{ mb: 2 }}>
                {activeProject.duration}
              </Typography>

              <Box sx={{ mb: 2 }}>
                {activeProject.tech.map((tech, i) => (
                  <Chip key={i} label={tech} sx={{ mr: 1, mb: 1 }} />
                ))}
              </Box>

              <Typography sx={{ mt: 2, lineHeight: 1.7, color: "text.primary" }}>
                {activeProject.description}
              </Typography>

              <Box sx={{ mt: 4, display: "flex", gap: 2 }}>
                {activeProject.github && (
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.open(activeProject.github, "_blank");
                    }}
                  >
                    View Code
                  </Button>
                )}

                {activeProject.live ? (
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.open(activeProject.live, "_blank");
                    }}
                  >
                    View Live App
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    disabled
                  >
                    Demo Coming Soon
                  </Button>
                )}
              </Box>
            </CardContent>
          </Box>
        )}
      </Dialog>
    </>
  );
}

export default Project;