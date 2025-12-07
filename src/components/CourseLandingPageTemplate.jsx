import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // CRITICAL IMPORT for routing
import Header from './Header';
import Footer from './Footer';
import './CourseLandingPageTemplate.css';

// Framer Motion Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
        opacity: 1, 
        transition: { 
            staggerChildren: 0.15,
            delayChildren: 0.3
        } 
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// **CRITICAL CHANGE: Added 'courseSlug' to props**
const CourseLandingPageTemplate = ({ title, tagline, image, overview, curriculumHighlights, careerOpportunities, backgroundVideo, courseSlug }) => {
    return (
        <>
            <Header />
            <div className="course-page-container">
                
                {/* --- 1. Hero Section --- */}
                <motion.section 
                    className="course-hero"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* --- BACKGROUND VIDEO ELEMENT (Uses imported URL directly) --- */}
                    {backgroundVideo && (
                        <video 
                            className="hero-background-video"
                            src={backgroundVideo} 
                            autoPlay 
                            loop 
                            muted
                            playsInline
                        />
                    )}
                    {/* --- Video Overlay for contrast --- */}
                    {backgroundVideo && <div className="hero-video-overlay"></div>}


                    <div className="hero-content-wrapper"> 
                        <div className="hero-text-content">
                            <motion.h1 className="course-page-title" variants={itemVariants}>{title}</motion.h1>
                            <motion.p className="course-page-tagline" variants={itemVariants}>{tagline}</motion.p>
                            
                            <motion.div className="hero-cta-group" variants={itemVariants}>
                                
                                {/* 1. VIEW SYLLABUS BUTTON (Links to dynamic syllabus page) */}
                                <Link to={`/courses/${courseSlug}/syllabus`} className="template-cta-button primary">
                                    View Syllabus
                                </Link>
                                
                                {/* 2. APPLY NOW BUTTON (Links to Signup page) */}
                                <Link to="/signup" className="template-cta-button secondary">
                                    Apply Now
                                </Link>
                                
                            </motion.div>
                        </div>
                        
                        <motion.div className="hero-image-container" variants={itemVariants}>
                            {/* Renders the full <img> or <video> JSX element passed from the page component */}
                            {image} 
                        </motion.div>
                    </div>
                </motion.section>

                {/* --- 2. Main Content Sections --- */}
                <motion.main 
                    className="course-main-content"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    
                    {/* Overview */}
                    <section className="course-section course-overview">
                        <h2 className="section-heading">Overview</h2>
                        <p>{overview}</p>
                    </section>

                    {/* Curriculum Highlights */}
                    <section className="course-section course-curriculum">
                        <h2 className="section-heading">Curriculum Highlights</h2>
                        <ul className="highlights-list">
                            {curriculumHighlights.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </section>
                    
                    {/* Career Opportunities */}
                    <section className="course-section course-careers">
                        <h2 className="section-heading">Career Opportunities</h2>
                        <div className="career-grid">
                            {careerOpportunities.map((job, index) => (
                                <div key={index} className="career-chip">💼 {job}</div>
                            ))}
                        </div>
                    </section>
                </motion.main>

            </div>
            <Footer />
        </>
    );
};

export default CourseLandingPageTemplate;