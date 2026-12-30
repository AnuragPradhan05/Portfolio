import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../styles/Projects.css";
import { motion } from "framer-motion";
import ProjectAccordion from "../components/ProjectAccordion";
import FloatingIcons from "/src/components/FloatingIcons";
import patientHistoryImg from "/src/assets/optimized/patient-history.webp";
import jrtransportImg from "/src/assets/optimized/jr-transport.webp";
import snakeImg from "/src/assets/optimized/snake-game.webp";
import pythonImg from "/src/assets/optimized/python-projects.webp";
import bloomifyImg from "/src/assets/optimized/bloomify.webp";
import loopThreeVideo from "/src/assets/loop3.mp4";
import mobileBackground from "/src/assets/mobile-backgrounds/projects.webp";
import ResponsiveBackground from "../components/ResponsiveBackground";
import { FaTimes } from "react-icons/fa";
import ScrollIndicator from "../components/ScrollIndicator";

import cert1Thumb from "/src/assets/optimized/certificate2-thumb.webp";
import cert2Thumb from "/src/assets/optimized/certificate1-thumb.webp";
import cert3Thumb from "/src/assets/optimized/certificate3-thumb.webp";
import cert1Full from "/src/assets/optimized/certificate2-full.webp";
import cert2Full from "/src/assets/optimized/certificate1-full.webp";
import cert3Full from "/src/assets/optimized/certificate3-full.webp";

import SEO from "../components/SEO";

const projectsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://anuragsite-five.vercel.app/projects#webpage",
      "url": "https://anuragsite-five.vercel.app/projects",
      "name": "Projects & Software Portfolio - Anurag Pradhan",
      "description": "Featured software projects, full-stack web applications, REST APIs, and open-source contributions by Anurag Pradhan.",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Bloomify",
            "url": "https://bloomify-ashen.netlify.app/" 
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Patient History Management API",
            "url": "https://github.com/AnuragPradhan05/patient-history-management-api"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "JR Transport Management System",
            "url": "https://github.com/Motuitionapplication/JrTransportManagement-Frontend-Angular"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Snake Game",
            "url": "https://github.com/AnuragPradhan05/Snake_game"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Python Mini Projects",
            "url": "https://github.com/AnuragPradhan05/python_projects"
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://anuragsite-five.vercel.app/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Projects",
          "item": "https://anuragsite-five.vercel.app/projects"
        }
      ]
    }
  ]
};

const Projects = () => {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveCert(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCert]);

  const projects = [
    {
      title: "Bloomify",
      desc: "Where emotions bloom into petals. A beautiful platform to transform feelings into digital flowers.",
      tech: ["React", "Firebase"],
      github: "https://github.com/AnuragPradhan05/Bloomify",
      live: "https://bloomify-ashen.netlify.app/",
      image: bloomifyImg,
    },
    {
      title: "Patient History Management API",
      desc: "A secure RESTful API for managing patient records and medical history with CRUD operations, validation, and a scalable Fast API architecture.",
      tech: ["Fast API", "Python", "SQLite", "REST API"],
      github: "https://github.com/AnuragPradhan05/patient-history-management-api",
      live: "",
      image: patientHistoryImg,
    },
    {
      title: "JR Transport",
      desc: "Driver & Transport Management System with clean UI.",
      tech: ["Angular", "Spring Boot"],
      github: [
        {
          name: "Frontend (Angular)",
          url: "https://github.com/Motuitionapplication/JrTransportManagement-Frontend-Angular",
        },
        {
          name: "Backend (Spring Boot)",
          url: "https://github.com/Motuitionapplication/JrTransportManagement-BackEnd-Spring",
        },
      ],
      image: jrtransportImg,
    },
    {
      title: "Snake Game",
      desc: "Classic snake game built using Python pygame.",
      tech: ["Python"],
      github: "https://github.com/AnuragPradhan05/Snake_game",
      live: "",
      image: snakeImg,
    },
    {
      title: "Python Mini Projects",
      desc: "KBC, Tic Tac Toe, Rock Paper Scissor, Book Store, etc.",
      tech: ["Python"],
      github:
        "https://github.com/AnuragPradhan05/python_projects/tree/main/projects",
      live: "",
      image: pythonImg,
    },
  ];

  const certificates = [
    {
      title: "Spring Boot + Angular Full Stack Training",
      thumbnail: cert1Thumb,
      fullImage: cert1Full,
      fullWidth: 1600,
      fullHeight: 1131,
    },
    {
      title: "Full Stack Developer Internship – AayraTechX",
      thumbnail: cert2Thumb,
      fullImage: cert2Full,
      fullWidth: 1600,
      fullHeight: 1131,
    },
    {
      title: "Additional Certificate",
      thumbnail: cert3Thumb,
      fullImage: cert3Full,
      fullWidth: 1800,
      fullHeight: 1274,
    },
  ];

  return (
    <motion.section
      className="projects-page"
    >
      <SEO
        title="Projects & Software Portfolio | Anurag Pradhan"
        description="Explore full-stack projects, REST APIs, and software applications built by Anurag Pradhan using React, Fast API, Angular, Spring Boot, and Python."
        path="/projects"
        schema={projectsSchema}
      />

      <ResponsiveBackground
        className="projects-background-video"
        video={loopThreeVideo}
        poster={mobileBackground}
      />

      <FloatingIcons />

      {/* ================= Projects ================= */}
      <h1 className="projects-title">My Projects</h1>

      <ProjectAccordion projects={projects} />

      {/* ================= Certificates ================= */}
      <h2 className="certificates-title">
        <span className="cert-line"></span>
        My Certifications
        <span className="cert-line"></span>
      </h2>


      <div className="cert-grid">
        {certificates.map((c, i) => (
          <motion.div
            key={i}
            className="cert-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.12 }}
            viewport={{ once: true }}
          >
            <img
              src={c.thumbnail}
              alt={`${c.title} Certificate`}
              className="cert-img"
              loading="lazy"
              decoding="async"
              width="700"
              height="495"
            />
            <h3>{c.title}</h3>

            <button
              className="cert-btn"
              onClick={() => setActiveCert(c)}
            >
              View Certificate
            </button>
          </motion.div>
        ))}
      </div>

      {/* ================= Popup Modal ================= */}
      {activeCert && createPortal(
        <div
          className="cert-modal"
          onClick={() => setActiveCert(null)}
        >
          <motion.div
            className="cert-popup-container"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate preview"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="cert-close"
              type="button"
              aria-label="Close certificate preview"
              onClick={() => setActiveCert(null)}
            >
              <FaTimes />
            </button>

            <img
              src={activeCert.fullImage}
              alt={`${activeCert.title} Certificate`}
              className="cert-popup-img"
              width={activeCert.fullWidth}
              height={activeCert.fullHeight}
              decoding="async"
            />
          </motion.div>
        </div>,
        document.body
      )}

      <ScrollIndicator />
    </motion.section>
  );
};

export default Projects;
