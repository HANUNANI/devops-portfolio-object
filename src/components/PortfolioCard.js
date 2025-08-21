import React from "react";
import "./PortfolioCard.css";
import { FaAws, FaDocker, FaPython, FaLinux, FaGitAlt, FaDatabase } from "react-icons/fa";
import { SiJenkins, SiKubernetes, SiTerraform, SiAnsible, SiArgo, SiPrometheus } from "react-icons/si";

const PortfolioCard = () => {
  return (
    <div className="portfolio-container">
      <div className="card">
        {/* Profile Section */}
        <div className="profile-wrapper">
          <div className="profile-ring"></div>
          <img
            src={process.env.PUBLIC_URL + "/hanu-new-profile.png"}
            alt="Profile"
            className="profile-img"
          />
        </div>

        <h1 className="name">M. L. Hanumanth Rao</h1>

        <p className="bio">
          Cloud and DevOps enthusiast! 💻 Passionate about automating infrastructure,
          building scalable systems & mastering CI/CD. 🚀 Skilled in AWS, Docker,
          Kubernetes, Terraform, Jenkins & more. Always exploring cloud technologies
          and containerization.
        </p>

        {/* Skills Section */}
        <h2 className="skills-title">⚡ Skills</h2>
        <div className="skills-grid">
          <FaAws size={35} color="#FF9900" />
          <FaDocker size={35} color="#0db7ed" />
          <SiKubernetes size={35} color="#326CE5" />
          <SiTerraform size={35} color="#7B42BC" />
          <SiJenkins size={35} color="#D33833" />
          <SiAnsible size={35} color="#EE0000" />
          <SiArgo size={35} color="#EF7B4D" />
          <FaDatabase size={35} color="#00758F" />
          <FaPython size={35} color="#3776AB" />
          <FaLinux size={35} color="#FCC624" />
          <FaGitAlt size={35} color="#F1502F" />
          <SiPrometheus size={35} color="#E6522C" /> {/* Added Prometheus */}
        </div>

        {/* Links Section */}
        <div className="links">
          <a
            href="https://www.linkedin.com/in/hanumanth-rao-mareedu-1799341bb/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="https://github.com/HANUNANI" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;
