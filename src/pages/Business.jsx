import React from 'react';
import CourseLandingPageTemplate from '../components/CourseLandingPageTemplate';
// --- Import the MP4 file to get its URL path from the bundler ---
import businessVideoURL from '../assets/business_strategy_loop.mp4'; 

const Business = () => {
    
    const pageData = {
        title: 'Business Strategy & Finance',
        tagline: 'Develop analytical and leadership skills to drive business growth and financial success.',
        
        // --- PASSING THE VIDEO ELEMENT TO THE 'image' PROP ---
        image: (
            <video 
                src={businessVideoURL} 
                alt="Business Strategy and Finance" 
                className="template-hero-image"
                autoPlay 
                loop 
                muted
                playsInline
            />
        ),
        
        backgroundVideo: businessVideoURL, 
        courseSlug: 'business', // CRITICAL: Used for /courses/business/syllabus route
        
        overview: 'Our Business track prepares you for roles in management, finance, and strategy. Courses cover financial modeling, market analysis, project management, and strategic leadership, focusing on practical application and decision-making.',
        curriculumHighlights: [
            'Advanced Financial Modeling',
            'Project Management (PMP/Scrum)',
            'Market Research and Analytics',
            'Corporate Strategy and Leadership',
            'Business Law Fundamentals'
        ],
        careerOpportunities: [
            'Financial Analyst',
            'Project Manager',
            'Business Development Associate',
            'Operations Manager'
        ],
    };

    return <CourseLandingPageTemplate {...pageData} />;
};

export default Business;