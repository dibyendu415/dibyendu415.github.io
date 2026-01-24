import React from 'react';
import { FaFacebook, FaInstagram, FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaCode } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    const fadeIn = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="about" className="section-padding about-section">
            <div className="container">
                <div className="about-content">

                    <motion.div
                        className="about-text"
                        ref={ref}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        variants={fadeIn}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>A LITTLE BIT ABOUT ME</h2>
                        <p>
                            I am a software engineer turned MBA candidate at <strong className="highlight">IIM Kozhikode (Class of 2026)</strong>, blending technical expertise with business acumen. Previously, I developed scalable banking solutions at <strong className="highlight">NatWest Group</strong>, mastering MERN, Python, and Spring Boot.
                        </p>
                        <p>
                            Passionate about building robust products, I gained strategy experience at <strong className="highlight">Plum</strong>. I love solving problems and bridging the gap between engineering and management to drive innovation.
                        </p>

                        <div className="social-links">
                            <a href="https://www.facebook.com/dibyendu.maji.336" target="_blank" rel="noreferrer" className="social-icon"><FaFacebook /></a>
                            <a href="https://www.instagram.com/dibyendu415/" target="_blank" rel="noreferrer" className="social-icon"><FaInstagram /></a>
                            <a href="https://github.com/dibyendu415" target="_blank" rel="noreferrer" className="social-icon"><FaGithub /></a>
                            <a href="https://www.linkedin.com/in/dibyendu-maji-3134b4149/" target="_blank" rel="noreferrer" className="social-icon"><FaLinkedin /></a>
                            <a href="mailto:dibyendumaji415@gmail.com" className="social-icon"><FaEnvelope /></a>
                        </div>

                        <div className="cta-buttons">
                            <a href="https://drive.google.com/file/d/1zDrO_lFGAVL31yMcQG0OlBZb6eqMOBxt/view?usp=sharing" target="_blank" rel="noreferrer" className="btn btn-primary">
                                My Resume <FaDownload />
                            </a>
                            <a href="https://www.linkedin.com/in/dibyendu-maji-3134b4149/" target="_blank" rel="noreferrer" className="btn btn-outline">
                                LinkedIn <FaLinkedin />
                            </a>
                            <a href="https://github.com/dibyendu415" target="_blank" rel="noreferrer" className="btn btn-outline">
                                GitHub <FaGithub />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="stats-grid"
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        variants={fadeIn}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="stat-card">
                            <span className="stat-number">25k+</span>
                            <span className="stat-label">Lines of Code</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">50+</span>
                            <span className="stat-label">Cups of Coffee</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">40+</span>
                            <span className="stat-label">Repositories</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">7</span>
                            <span className="stat-label">Hackathons</span>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
