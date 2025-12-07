import React from 'react';
import CourseLandingPageTemplate from '../components/CourseLandingPageTemplate';
import technologyVideoURL from '../assets/technology_loop.mp4'; 

// --- CRITICAL FIX: EXPORT THE RAW DATA OBJECT ---
export const technologyCourseData = {
    title: 'Technology & Software Engineering',
    tagline: 'From Web Development to AI, master the foundational skills shaping the future of tech.',
    
    // The image prop MUST BE a function or a component, 
    // as it contains JSX (<video> tag), which cannot be exported directly in this object
    // The component will define it within its function scope.
    
    backgroundVideo: technologyVideoURL, 
    courseSlug: 'technology', // CRITICAL: Used for /courses/technology/syllabus route
    
    overview: 'This track encompasses all career-focused courses in coding, cloud infrastructure, and data. Learn to build full-stack applications, manage large datasets, or secure digital systems. Ideal for career changers and aspiring tech professionals.',
    curriculumHighlights: [
        'Full-Stack JavaScript (React, Node.js)',
        'Cloud Fundamentals (AWS/Azure)',
        'Algorithms and Data Structures',
        'Agile and Scrum Methodologies',
        'Cybersecurity Basics'
    ],
    careerOpportunities: [
        'Software Engineer',
        'DevOps Specialist',
        'Data Analyst',
        'Solutions Architect'
    ],
};


const Technology = () => {
    
    // Define the image/video element here, as it's JSX
    const imageElement = (
        <video 
            src={technologyCourseData.backgroundVideo} // Reusing the URL for the foreground video
            alt="Technology Courses" 
            className="template-hero-image"
            autoPlay 
            loop 
            muted
            playsInline
        />
    );
    
    // Combine the data with the image element before passing to the template
    const fullPageData = {
        ...technologyCourseData,
        image: imageElement
    };

    return <CourseLandingPageTemplate {...fullPageData} />;
};

export default Technology;