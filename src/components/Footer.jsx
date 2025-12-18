import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';


const Footer = () => {
    return (
        <footer className="footer section">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <h3>Yellow Hills</h3>
                    <p>A tranquil escape for food lovers in the heart of Dehradun.</p>
                    <div className="social-links">
                        <a href="#" className="social-link"><Instagram size={20} /></a>
                        <a href="#" className="social-link"><Facebook size={20} /></a>
                        <a href="#" className="social-link"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/menu">Menu</a></li>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <h4>Contact Us</h4>
                    <p><MapPin size={16} /> Rajpur Road, Dehradun</p>
                    <p><Phone size={16} /> +91 98765 43210</p>
                    <p><Mail size={16} /> hello@yellowhillscafe.com</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Yellow Hills Cafe. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
