import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaPhp, FaNode, FaGitAlt, FaBootstrap, FaWordpress } from 'react-icons/fa';
import './Skills.css';

const skills = [
    { name: "Product Strategy & Roadmap", percentage: 85 },
    { name: "Java & Spring Boot", percentage: 80 },
    { name: "Python & Data Analysis", percentage: 85 },
    { name: "JavaScript (React/Node.js)", percentage: 75 },
    { name: "Agile & Scrum Methodologies", percentage: 90 },
    { name: "C++ (STL) & Algorithms", percentage: 70 },
    { name: "SQL & Database Design", percentage: 80 },
    { name: "User Research & UX", percentage: 75 }
];

const Skills = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section id="skills" className="section-padding skills-section">
            <div className="container">
                <motion.h2
                    className="text-center section-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Skills
                </motion.h2>
                <p className="text-center" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    I've been doing web development for about 1.5 year now, and I'm always eager to learn more in this fast paced industry.
                </p>

                <div className="skills-container" ref={ref}>
                    {skills.map((skill, index) => (
                        <div className="skill-item" key={index}>
                            <div className="skill-info">
                                <span>{skill.name}</span>
                                <span>{skill.percentage}%</span>
                            </div>
                            <div className="skill-bar">
                                <motion.div
                                    className="skill-progress"
                                    initial={{ width: 0 }}
                                    animate={inView ? { width: `${skill.percentage}%` } : {}}
                                    transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="tech-stack-marquee">
                    <div className="marquee-content">
                        <FaHtml5 className="tech-icon" />
                        <FaCss3Alt className="tech-icon" />
                        <FaJs className="tech-icon" />
                        <FaReact className="tech-icon" />
                        <FaPython className="tech-icon" />
                        <FaPhp className="tech-icon" />
                        <FaNode className="tech-icon" />
                        <FaGitAlt className="tech-icon" />
                        <FaBootstrap className="tech-icon" />
                        <FaWordpress className="tech-icon" />
                        {/* Duplicate for seamless loop */}
                        <FaHtml5 className="tech-icon" />
                        <FaCss3Alt className="tech-icon" />
                        <FaJs className="tech-icon" />
                        <FaReact className="tech-icon" />
                        <FaPython className="tech-icon" />
                        <FaPhp className="tech-icon" />
                        <FaNode className="tech-icon" />
                        <FaGitAlt className="tech-icon" />
                        <FaBootstrap className="tech-icon" />
                        <FaWordpress className="tech-icon" />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Skills;
