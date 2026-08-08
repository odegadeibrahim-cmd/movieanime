import React from 'react';
import { siteData } from '../../lib/site-data';

const ServicesPage = () => {
    return (
        <div>
            <h1>Our Services</h1>
            <p>At IBRODE, we offer a range of services to meet your business needs:</p>
            <ul>
                <li>Consulting Services</li>
                <li>Project Management</li>
                <li>Software Development</li>
                <li>Digital Marketing</li>
                <li>Customer Support</li>
            </ul>
            <h2>Contact Us</h2>
            <p>If you have any questions about our services, feel free to reach out:</p>
            <p>Phone: {siteData.phone}</p>
            <p>Email: <a href={`mailto:${siteData.email}`}>{siteData.email}</a></p>
            <p>Address: {siteData.address}</p>
        </div>
    );
};

export default ServicesPage;