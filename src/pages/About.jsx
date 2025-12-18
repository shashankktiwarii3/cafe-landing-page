import React from 'react';
import AboutSection from '../components/AboutSection';

const About = () => {
    return (
        <main style={{ paddingTop: '80px' }}>
            <section className="section">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h1 style={{ fontSize: '3rem', color: 'var(--secondary)', marginBottom: '1rem' }}>About Us</h1>
                    </div>
                    <AboutSection />
                    <div style={{ marginTop: '4rem', maxWidth: '800px', marginInline: 'auto', textAlign: 'center' }}>
                        <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Our Philosophy</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                            We believe in the power of good food and great views. Yellow Hills Cafe was born out of a desire to create a sanctuary where people can disconnect from the digital world and reconnect with nature (and caffeine).
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
