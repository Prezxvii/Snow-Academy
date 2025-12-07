import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import './SyllabusTemplate.css';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/**
 * SyllabusTemplate Component
 * Displays a detailed syllabus structure for a course.
 * @param {object} props - Course data props.
 * @param {string} props.title - The title of the course (e.g., 'Technology & Software Engineering').
 * @param {string} props.courseSlug - The URL slug for linking back to the course page (e.g., 'technology').
 * @param {string[]} props.curriculumHighlights - Array of key topics from the course page.
 */
const SyllabusTemplate = ({ title, curriculumHighlights, courseSlug }) => {

    // Define the module structure using the highlights
    const highlights = curriculumHighlights || [];
    const splitPoint1 = Math.floor(highlights.length / 3);
    const splitPoint2 = Math.floor(highlights.length * 2 / 3);

    const MODULES = [
        { id: 1, name: 'Foundation & Setup', topics: highlights.slice(0, splitPoint1) },
        { id: 2, name: 'Core Principles', topics: highlights.slice(splitPoint1, splitPoint2) },
        { id: 3, name: 'Advanced Concepts & Mastery', topics: highlights.slice(splitPoint2) },
        { id: 4, name: 'Final Project & Career Prep', topics: ['Portfolio Building', 'Capstone Project', 'Interview Strategies & Mock Sessions'] },
    ];
    
    // Add fallback data if curriculumHighlights is empty or too short
    if (highlights.length < 3) {
        MODULES.splice(0, MODULES.length, {
            id: 1, 
            name: 'Course Structure', 
            topics: highlights.length > 0 ? highlights : ['Introduction to the Field', 'Basic Concepts', 'Next Steps & Resources']
        });
        MODULES.push({ id: 2, name: 'Final Project & Career Prep', topics: ['Capstone Project', 'Career Strategies'] });
    }
    
    // 


    return (
        <>
            <Header />
            <motion.div 
                className="syllabus-page-container"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.header className="syllabus-header" variants={itemVariants}>
                    {/* Link back to the course landing page */}
                    <Link to={`/courses/${courseSlug}`} className="back-link">
                        &larr; Back to Course Overview
                    </Link>
                    <h1 className="syllabus-title">{title} Syllabus</h1>
                    <p className="syllabus-subtitle">A detailed look at what you'll master in this program.</p>
                </motion.header>

                <div className="syllabus-grid">
                    {MODULES.map((module) => (
                        <motion.div key={module.id} className="module-card" variants={itemVariants}>
                            <h2 className="module-title">Module {module.id}: {module.name}</h2>
                            <ul className="topic-list">
                                {module.topics.map((topic, index) => (
                                    <li key={index}>— {topic}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                <motion.section className="syllabus-footer-cta" variants={itemVariants}>
                    <h2>Ready to start your future?</h2>
                    <p>Enrollment is open now. Secure your spot and begin learning instantly.</p>
                    {/* Link to the Signup/Application Page */}
                    <Link to="/signup" className="syllabus-cta-button">
                        Start Enrollment Today
                    </Link>
                </motion.section>

            </motion.div>
            <Footer />
        </>
    );
};

export default SyllabusTemplate;