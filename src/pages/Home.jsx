import React from 'react';
import Hero from '../components/Hero';
import MenuGrid from '../components/MenuGrid';
import AboutSection from '../components/AboutSection';

const Home = () => {
    return (
        <main>
            <Hero />

            <section className="section bg-surface">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '2.5rem', color: 'var(--secondary)', marginBottom: '1rem' }}>Customer Favorites</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Curated selections for the perfect morning.</p>
                    </div>
                    <MenuGrid />
                </div>
            </section>

            <AboutSection />
        </main>
    );
};

export default Home;
