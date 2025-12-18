import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';


const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">
                    Taste the Nature in
                    <span>Yellow Hills</span>
                </h1>
                <p className="hero-subtitle">
                    Experience the finest coffee and cuisine amidst the serene hills of Dehradun.
                    Where every sip comes with a view.
                </p>
                <div className="hero-actions">
                    <Link to="/menu" className="btn btn-primary">
                        View Menu
                    </Link>
                    <Link to="/about" className="btn btn-outline text-light" style={{ color: 'white', borderColor: 'white' }}>
                        Our Story
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
