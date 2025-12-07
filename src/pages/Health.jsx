import React from 'react';
import CourseLandingPageTemplate from '../components/CourseLandingPageTemplate';
// --- Import the MP4 file to get its URL path from the bundler ---
import healthVideoURL from '../assets/health_wellness_loop.mp4'; 

const Health = () => {
    
    const pageData = {
        title: 'Health & Wellness Fundamentals',
        tagline: 'Explore careers in healthcare administration, public health, and wellness coaching.',
        
        // --- PASSING THE VIDEO ELEMENT TO THE 'image' PROP ---
        image: (
            <video 
                src={healthVideoURL} 
                alt="Health and Wellness" 
                className="template-hero-image"
                autoPlay 
                loop 
                muted
                playsInline
            />
        ),
        
        backgroundVideo: healthVideoURL, 
        courseSlug: 'health', // CRITICAL: Used for /courses/health/syllabus route
        
        overview: 'Our Health track provides foundational knowledge for non-clinical roles in the vast healthcare industry. Topics include health informatics, patient administration, public health policy, and wellness program development.',
        curriculumHighlights: [
            'Health Data Management',
            'Healthcare Compliance and Ethics',
            'Public Health Policy Analysis',
            'Nutrition and Wellness Coaching',
            'Medical Office Administration'
        ],
        careerOpportunities: [
            'Health Information Manager',
            'Medical Biller/Coder',
            'Wellness Coach',
            'Public Health Specialist'
        ],
    };

    return <CourseLandingPageTemplate {...pageData} />;
};

export default Health;