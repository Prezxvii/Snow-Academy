import React from 'react';
import { motion } from 'framer-motion'; // <-- Import motion
import './Footer.css';

// Animation variants for the entire footer container
const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
        opacity: 1, 
        y: 0, 
        transition: { 
            duration: 0.8, 
            ease: "easeOut",
            staggerChildren: 0.1 // Stagger links slightly 
        } 
    },
};

// Animation variants for individual columns (optional, but nice)
const columnVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};


const Footer = () => {
    // Define the navigation links for each column
    const courseLinks = [
        { name: 'Web Development', url: '/courses/webdev' },
        { name: 'Data Science', url: '/courses/data' },
        { name: 'UX/UI Design', url: '/courses/design' },
        { name: 'Business Strategy', url: '/courses/business' },
    ];

    const companyLinks = [
        { name: 'About Us', url: '/about' },
        { name: 'Careers', url: '/careers' },
        { name: 'Blog', url: '/blog' },
        { name: 'Privacy Policy', url: '/policy' },
        { name: 'Terms of Service', url: '/terms' },
    ];

    const supportLinks = [
        { name: 'FAQ', url: '/faq' },
        { name: 'Contact Us', url: '/contact' },
        { name: 'Sitemap', url: '/sitemap' },
    ];

    return (
        <footer className="footer-section">
            {/* Apply motion to the footer container */}
            <motion.div 
                className="footer-container"
                variants={footerVariants}
                initial="hidden"
                whileInView="visible" // Animation triggers when scrolled into view
                viewport={{ once: true, amount: 0.3 }} // Ensures it only plays once
            >
                
                {/* Column 1: Logo and Mission */}
                <motion.div className="footer-column footer-brand" variants={columnVariants}>
                    <div className="footer-logo-container">
                        <span className="logo-initials">SA</span> 
                        <span className="logo-site-name">{` SNOW ACADEMY `}</span> 
                    </div>
                    <p className="footer-mission">
                        Empowering the next generation of professionals through flexible, career-focused online learning.
                    </p>
                    <p className="footer-copyright">
                        &copy; {new Date().getFullYear()} Snow Academy. All rights reserved.
                    </p>
                </motion.div>

                {/* Column 2: Courses */}
                <motion.div className="footer-column" variants={columnVariants}>
                    <h4 className="footer-heading">Courses</h4>
                    <ul className="footer-links-list">
                        {courseLinks.map(link => (
                            <li key={link.name}><a href={link.url} className="footer-link">{link.name}</a></li>
                        ))}
                    </ul>
                </motion.div>

                {/* Column 3: Company */}
                <motion.div className="footer-column" variants={columnVariants}>
                    <h4 className="footer-heading">Company</h4>
                    <ul className="footer-links-list">
                        {companyLinks.map(link => (
                            <li key={link.name}><a href={link.url} className="footer-link">{link.name}</a></li>
                        ))}
                    </ul>
                </motion.div>

                {/* Column 4: Support */}
                <motion.div className="footer-column" variants={columnVariants}>
                    <h4 className="footer-heading">Support</h4>
                    <ul className="footer-links-list">
                        {supportLinks.map(link => (
                            <li key={link.name}><a href={link.url} className="footer-link">{link.name}</a></li>
                        ))}
                    </ul>
                </motion.div>

            </motion.div>
        </footer>
    );
};

export default Footer;