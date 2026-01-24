import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Experience.css';

const experiences = [
    {
        company: "Plum Goodness",
        role: "Ecommerce - Intern",
        date: "Apr '25 - Jun '25",
        description: "Currently driving pricing strategy by identifying non-KVI SKUs and benchmarking 10+ competitors. Leveraging Agentic AI to analyze 15+ product parameters, reducing research time by 85%. Designed media strategies for Amazon & Meta, projecting 3x visibility uplift.",
        align: "left"
    },
    {
        company: "NatWest Group",
        role: "Software Engineer",
        date: "July 2021 – May 2024",
        description: "Built a Risk & Finance Management Platform improving operational efficiency by 30%. Designed backend services using Spring Boot & Kafka, handling 2.5M+ transactions/day. Optimized React UI workflows, boosting productivity by 25%. Received Living Values Award for automating testing frameworks.",
        align: "right"
    }
];

const Experience = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="experience" className="section-padding experience-section">
            <div className="container">
                <motion.h2
                    className="text-center section-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    My Experience
                </motion.h2>

                <div className="timeline" ref={ref}>
                    {experiences.map((exp, index) => (
                        <motion.div
                            className={`timeline-item ${exp.align}`}
                            key={index}
                            initial={{ opacity: 0, x: exp.align === 'left' ? -50 : 50 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <div className="timeline-content">
                                <div className="timeline-date">{exp.date}</div>
                                <h3 className="timeline-title">{exp.company}</h3>
                                <h4 className="timeline-role">{exp.role}</h4>
                                <p>{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
