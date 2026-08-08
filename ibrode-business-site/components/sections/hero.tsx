import React from 'react';
import { Container } from '../ui/container';

const Hero: React.FC = () => {
    return (
        <section className="hero">
            <Container>
                <div className="hero-content">
                    <h1>Welcome to IBRODE</h1>
                    <p>Your trusted partner for innovative solutions.</p>
                    <a href="/contact" className="cta-button">Get in Touch</a>
                </div>
            </Container>
        </section>
    );
};

export default Hero;