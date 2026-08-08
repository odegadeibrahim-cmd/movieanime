import React from 'react';
import Link from 'next/link';
import Logo from './logo';

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="header-container">
                <Logo />
                <nav className="navigation">
                    <ul className="nav-list">
                        <li className="nav-item">
                            <Link href="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/services">Services</Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/contact">Contact</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;