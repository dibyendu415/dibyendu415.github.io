import React from 'react';
import { FaLaptopCode, FaServer, FaChartLine } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Services.css';

const servicesData = [
    {
        icon: <FaServer />,
        title: "Backend Engineering",
        description: "Architecting scalable banking solutions and robust microservices using Java, Spring Boot, and Python. I specialize in building secure, high-performance APIs that power complex systems."
    },
    {
        icon: <FaChartLine />,
        title: "Product Management",
        description: "Bridging the gap between technology and business. I leverage data-driven insights and strategic thinking to define product roadmaps, go-to-market strategies, and user-centric experiences."
    },
    {
        icon: <FaLaptopCode />,
        title: "Full Stack Development",
        description: "Crafting end-to-end web applications with the MERN stack. From pixel-perfect frontends to efficient database schemas, I build modern digital products that solve real problems."
    }
];

const Services = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="services" className="section-padding services-section">
            <div className="container" ref={ref}>
                <motion.div
                    className="section-header text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2>What I Do</h2>
                </motion.div>

                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <motion.div
                            className="service-card"
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
