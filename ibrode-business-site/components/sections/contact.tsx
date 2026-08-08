import React from 'react';
import { siteData } from '../../lib/site-data';

const ContactSection: React.FC = () => {
    return (
        <section className="contact-section">
            <h2>Contact Us</h2>
            <div className="contact-info">
                <p><strong>Phone:</strong> {siteData.phone}</p>
                <p><strong>Email:</strong> <a href={`mailto:${siteData.email}`}>{siteData.email}</a></p>
                <p><strong>Address:</strong> {siteData.address}</p>
            </div>
            <form className="contact-form">
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" name="name" required />
                
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />
                
                <label htmlFor="message">Message:</label>
                <textarea id="message" name="message" required></textarea>
                
                <button type="submit">Send Message</button>
            </form>
        </section>
    );
};

export default ContactSection;