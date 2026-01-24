import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Projects.css';

const projects = [
    {
        title: "SMS-Based Info Platform",
        category: "Backend",
        image: "/assets/img/portfolio/sms.png",
        link: "#",
        description: "Offline-first system enabling users to fetch nearby hospitals via SMS. Built request flows using Node.js, Express, and Twilio webhooks."
    },
    {
        title: "Cypress Test Generator",
        category: "Automation",
        image: "/assets/img/portfolio/cypress.png",
        link: "#",
        description: "Middleware that auto-generates Cypress test files to reduce manual effort. Integrated with TeamCity CI pipelines to validate every build."
    },
    {
        title: "AI Market Intelligence",
        category: "ML/AI",
        image: "/assets/img/portfolio/AI.png",
        link: "#",
        description: "Analyzed 15+ product parameters using Agentic AI for competitive pricing. Automated data collection across 10 brands using Python & Selenium."
    },
    {
        title: "Round Up Fintech App",
        category: "Full Stack",
        image: "/assets/img/portfolio/Round Up.png",
        link: "#",
        description: "Microservices-based fintech app that auto-invests spare change. Built with Spring Boot backend and interactive Angular frontend."
    }
];

const categories = ["All", "Full Stack", "Backend", "ML/AI", "Automation"];

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    const filteredProjects = activeFilter === "All"
        ? projects
        : projects.filter(project => project.category === activeFilter);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="portfolio" className="section-padding projects-section">
            <div className="container">
                <motion.h2
                    className="text-center section-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    ref={ref}
                >
                    Selected Projects
                </motion.h2>

                <div className="filter-container">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                            onClick={() => setActiveFilter(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    layout
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredProjects.map((project) => (
                            <motion.a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                layout
                                variants={itemVariants}
                                initial="hidden"
                                animate="visible"
                                exit={{ opacity: 0, scale: 0.9 }}
                                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                                className="project-card"
                                key={project.title}
                            >
                                <div className="project-img-container">
                                    <img src={project.image} alt={project.title} className="project-img" />
                                    <div className="project-overlay">
                                        <p className="project-description">{project.description}</p>
                                    </div>
                                </div>
                                <div className="project-info">
                                    <h3 className="project-title">{project.title}</h3>
                                    <span className="project-category">{project.category}</span>
                                </div>
                            </motion.a>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
