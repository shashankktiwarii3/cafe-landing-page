import React from 'react';
import MenuGrid from '../components/MenuGrid';

const Menu = () => {
    return (
        <main style={{ paddingTop: '80px' }}>
            <section className="section bg-surface">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h1 style={{ fontSize: '3rem', color: 'var(--secondary)', marginBottom: '1rem' }}>Our Menu</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Explore our wide range of coffees, snacks, and meals.</p>
                    </div>
                    <MenuGrid />
                </div>
            </section>
        </main>
    );
};

export default Menu;
