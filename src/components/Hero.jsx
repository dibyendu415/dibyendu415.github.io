import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaChevronDown } from 'react-icons/fa';
import ParticleBackground from './ParticleBackground';
import './Hero.css';

const roles = ["Product Manager", "Software Engineer", "Strategist", "Tech Enthusiast"];

const Hero = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="hero" className="hero">
            <ParticleBackground />
            <div className="hero-overlay"></div>

            <div className="hero-content">
                <motion.div
                    className="profile-img-container"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <img src="/assets/img/me.jpg" alt="Dibyendu Maji" className="profile-img" />
                </motion.div>

                <motion.h1
                    className="hero-title"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Dibyendu Maji
                </motion.h1>

                <div className="hero-subtitle">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            {roles[index]}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <Link to="about" smooth={true} duration={500} offset={-80} className="scroll-down">
                <FaChevronDown />
            </Link>
        </section>
    );
};

export default Hero;
