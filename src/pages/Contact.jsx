import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';


const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <main style={{ paddingTop: '80px' }}>
            <section className="section bg-surface">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h1 style={{ fontSize: '3rem', color: 'var(--secondary)', marginBottom: '1rem' }}>Contact Us</h1>
                        <p style={{ color: 'var(--text-muted)' }}>We'd love to hear from you. Visit us or send a message.</p>
                    </div>

                    <div className="contact-grid">

                        <div className="contact-info">
                            <h2>Get in Touch</h2>
                            <div className="contact-details">
                                <div className="contact-item">
                                    <MapPin size={24} />
                                    <div>
                                        <h3 style={{ marginBottom: '0.25rem' }}>Visit Us</h3>
                                        <p>123 Rajpur Road, Near Pacific Mall,<br />Dehradun, Uttarakhand 248001</p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <Phone size={24} />
                                    <div>
                                        <h3 style={{ marginBottom: '0.25rem' }}>Call Us</h3>
                                        <p>+91 98765 43210</p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <Mail size={24} />
                                    <div>
                                        <h3 style={{ marginBottom: '0.25rem' }}>Email Us</h3>
                                        <p>hello@yellowhillscafe.com</p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <Clock size={24} />
                                    <div>
                                        <h3 style={{ marginBottom: '0.25rem' }}>Opening Hours</h3>
                                        <p>Mon - Sun: 8:00 AM - 10:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="contact-form-container">
                            <h2>Send a Message</h2>
                            <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
                                Have a question or want to book a table? Fill out the form below.
                            </p>

                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        placeholder="How can we help you?"
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contact;
