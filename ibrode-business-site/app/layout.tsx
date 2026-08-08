import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import '../styles/globals.css';

const Layout = ({ children }) => {
    return (
        <div>
            <Header />
            <main>{children}</main>
            <Footer />
        </div>
    );
};

export default Layout;