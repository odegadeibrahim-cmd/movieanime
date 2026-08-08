import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import { metadata } from '../lib/metadata';

const HomePage = () => {
    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to IBRODE</h1>
                <p>Your trusted partner in business solutions.</p>
                <p>Contact us today to learn more about our services!</p>
            </main>
            <Footer />
        </div>
    );
};

export const getStaticProps = async () => {
    return {
        props: {
            metadata,
        },
    };
};

export default HomePage;