import React from 'react';
import { FaFacebook, FaInstagram, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { animateScroll as scroll } from 'react-scroll';
import './Footer.css';

const Footer = () => {
    const scrollToTop = () => {
        scroll.scrollToTop();
    };

    return (
        <footer className="footer-section">
            <div className="container">
                <h3 className="footer-title">WANT MORE OF ME?</h3>

                <div className="footer-socials">
                    <a href="https://www.facebook.com/dibyendu.maji.336" target="_blank" rel="noreferrer" className="footer-icon"><FaFacebook /></a>
                    <a href="https://www.instagram.com/dibyendu415/" target="_blank" rel="noreferrer" className="footer-icon"><FaInstagram /></a>
                    <a href="https://github.com/dibyendu415" target="_blank" rel="noreferrer" className="footer-icon"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/dibyendu-maji-3134b4149/" target="_blank" rel="noreferrer" className="footer-icon"><FaLinkedin /></a>
                    <a href="mailto:dibyendumaji415@gmail.com" className="footer-icon"><FaEnvelope /></a>
                </div>

                <div className="scroll-top-container">
                    <div className="scroll-top-btn" onClick={scrollToTop}>
                        <img src="/img/rocket12.png" alt="Scroll to top" className="rocket-img" />
                    </div>
                    <span className="beam-text">Beam me up, Scotty!</span>
                </div>

                <p className="copyright">
                    <span className="heart">❤</span> by Dibyendu © {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
