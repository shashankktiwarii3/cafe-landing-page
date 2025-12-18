import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';


const AboutSection = () => {
    return (
        <section className="about-section section">
            <div className="container about-grid">
                <motion.div
                    className="about-image"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" alt="Cafe Interior" />
                </motion.div>

                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <h2>Our Story</h2>
                    <p>
                        Yellow Hills Cafe started with a simple dream: to serve the finest coffee with the best views in Dehradun.
                        Nestled in the foothills of the Himalayas, we bring you closer to nature with every sip.
                    </p>
                    <p>
                        We source our beans from local estates and our ingredients from nearby farms, ensuring that our food is not just delicious, but sustainable.
                    </p>
                    <Link to="/about" className="btn btn-outline">Read More</Link>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;
