import React from 'react';
import { siteData } from '../../lib/site-data';

const AboutPage = () => {
    return (
        <div>
            <h1>About IBRODE</h1>
            <p>Welcome to IBRODE, where we are dedicated to providing exceptional services to our clients. Our mission is to deliver quality and value in everything we do.</p>
            <h2>Our Values</h2>
            <ul>
                <li>Integrity</li>
                <li>Innovation</li>
                <li>Customer Satisfaction</li>
                <li>Teamwork</li>
            </ul>
            <h2>Contact Information</h2>
            <p>If you have any questions or would like to learn more about our services, please reach out to us:</p>
            <p>Email: {siteData.email}</p>
            <p>Phone: {siteData.phone}</p>
            <p>Address: {siteData.address}</p>
        </div>
    );
};

export default AboutPage;