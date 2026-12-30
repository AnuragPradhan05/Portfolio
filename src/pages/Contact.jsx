import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import { motion, useInView } from "framer-motion";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import ScrollIndicator from "../components/ScrollIndicator";

import FloatingIcons from "/src/components/FloatingIcons";
import loopFourVideo from "/src/assets/loop4.mp4";
import mobileBackground from "/src/assets/mobile-backgrounds/contact.webp";
import ResponsiveBackground from "../components/ResponsiveBackground";
import "/src/styles/Contact.css";

/* ─── Reusable scroll-reveal wrapper ─── */
const Reveal = ({ children, delay = 0, direction = "up" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-50px",
  });

  const variants = {
    hidden: {
      opacity: 0,
      y:
        direction === "up"
          ? 50
          : direction === "down"
          ? -50
          : 0,
      x:
        direction === "left"
          ? 50
          : direction === "right"
          ? -50
          : 0,
    },

    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.7,
        delay,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="reveal-wrapper"
    >
      {children}
    </motion.div>
  );
};

import SEO from "../components/SEO";

const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://anuragsite-five.vercel.app/contact#webpage",
      "url": "https://anuragsite-five.vercel.app/contact",
      "name": "Contact Anurag Pradhan",
      "description": "Contact page for software development inquiries, project collaborations, and hiring Anurag Pradhan.",
      "mainEntity": {
        "@type": "Person",
        "name": "Anurag Pradhan",
        "email": "mailto:pradhananurag2005@gmail.com",
        "telephone": "+91 82606 89967",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bhubaneswar",
          "addressRegion": "Odisha",
          "postalCode": "751024",
          "addressCountry": "India"
        }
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
          "name": "Contact",
          "item": "https://anuragsite-five.vercel.app/contact"
        }
      ]
    }
  ]
};

const Contact = () => {

  /* FORM REF */
  const form = useRef();

  /* SEND EMAIL FUNCTION */
  const sendEmail = (e) => {
    e.preventDefault();

    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      background: "#1b1b1b", // matching the contact form bg
      color: "#f2f2f2",
      iconColor: "#ff8c00",
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      }
    });

    emailjs
      .sendForm(
        "service_blya6s3",
        "template_dvnpb7i",
        form.current,
        "2mZE7f79yMebsK5iQ"
      )
      .then(
        (result) => {
          console.log(result.text);
          Toast.fire({
            icon: "success",
            title: "Message Sent Successfully!"
          });
        },
        (error) => {
          console.log(error.text);
          Toast.fire({
            icon: "error",
            title: "Failed to send message"
          });
        }
      );

    e.target.reset();
  };

  return (
    <motion.section
      className="contact-page-v2"
    >
      <SEO
        title="Contact Anurag Pradhan | Full-Stack Web Developer"
        description="Get in touch with Anurag Pradhan for web development, full-stack projects, software solutions, or REST API development opportunities."
        path="/contact"
        schema={contactSchema}
      />

      <ResponsiveBackground
        className="contact-background-video"
        video={loopFourVideo}
        poster={mobileBackground}
      />

      <FloatingIcons />

      <div className="contact-container">

        {/* HEADER */}
        <header className="contact-header">

          <Reveal direction="down" delay={0.1}>
            <h1 className="contact-super-title">
              CONTACT ME
            </h1>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <p className="contact-header-subtitle">
              Have a project in mind or just want to say hi?
              Feel free to reach out. I am always open to
              discussing new projects, creative ideas,
              or opportunities to be part of your visions.
            </p>
          </Reveal>

        </header>

        <Reveal direction="up" delay={0.35}>
          <section className="contact-panel" aria-label="Contact information and message form">
            <div className="contact-panel-info">
              <span className="contact-eyebrow">LET'S CONNECT</span>
              <h2 className="contact-panel-title">Let’s build something meaningful.</h2>
              <p className="contact-panel-copy">
                Have a project in mind, need a developer, or just want to say hello?
                Send me a message and I’ll get back to you.
              </p>

              <div className="contact-methods">
                <a className="contact-method" href="mailto:pradhananurag2005@gmail.com">
                  <span className="contact-method-icon"><FaEnvelope /></span>
                  <span>
                    <small>Email</small>
                    <strong>pradhananurag2005@gmail.com</strong>
                  </span>
                </a>

                <a className="contact-method" href="tel:+918260689967">
                  <span className="contact-method-icon"><FaPhoneAlt /></span>
                  <span>
                    <small>Phone</small>
                    <strong>+91 82606 89967</strong>
                  </span>
                </a>

                <div className="contact-method">
                  <span className="contact-method-icon"><FaMapMarkerAlt /></span>
                  <span>
                    <small>Location</small>
                    <strong>Bhubaneswar, Odisha, India</strong>
                  </span>
                </div>
              </div>

              <div className="contact-panel-socials" aria-label="Social profiles">
                <a href="https://github.com/AnuragPradhan05" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <FaGithub />
                </a>
                <a href="http://www.linkedin.com/in/anurag-pradhan-5b398130a" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
              </div>
            </div>

            <div className="contact-panel-form">
              <div className="contact-form-heading">
                <span className="contact-eyebrow">SEND A MESSAGE</span>
                <h3>Tell me about your idea</h3>
              </div>

              <form ref={form} onSubmit={sendEmail}>
                <div className="input-group">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="from_name"
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="from_email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    name="message"
                    placeholder="Tell me a little about what you’re working on..."
                    required
                  />
                </div>

                <button type="submit" className="send-msg-btn">
                  Send Message <span aria-hidden="true">↗</span>
                </button>
              </form>
            </div>
          </section>
        </Reveal>

      </div>

      <ScrollIndicator />
    </motion.section>
  );
};

export default Contact;