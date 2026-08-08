import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} IBRODE. All rights reserved.</p>
                <div className="footer-links">
                    <a href="/privacy">Privacy Policy</a>
                    <a href="/contact">Contact Us</a>
                </div>
            </div>
            <div className="footer-contact">
                <p>Phone: (123) 456-7890</p>
                <p>Email: info@ibrode.com</p>
                <p>Address: 123 Business Rd, Business City, BC 12345</p>
            </div>
        </footer>
    );
};

export default Footer;