import React from 'react';
import CourseLandingPageTemplate from '../components/CourseLandingPageTemplate';
// --- Import the MP4 file to get its URL path from the bundler ---
import educationVideoURL from '../assets/education_training_loop.mp4'; 

const Education = () => {
    
    const pageData = {
        title: 'Education & Professional Development',
        tagline: 'Master modern pedagogy, instructional design, and corporate training techniques.',
        
        // --- PASSING THE VIDEO ELEMENT TO THE 'image' PROP ---
        image: (
            <video 
                src={educationVideoURL} 
                alt="Education and Training" 
                className="template-hero-image"
                autoPlay 
                loop 
                muted
                playsInline
            />
        ),
        
        backgroundVideo: educationVideoURL, 
        courseSlug: 'education', // CRITICAL: Used for /courses/education/syllabus route
        
        overview: 'This track is designed for current and aspiring educators, trainers, and instructional designers. Learn how to create engaging online content, evaluate learning outcomes, and utilize educational technology (EdTech) tools for maximum impact.',
        curriculumHighlights: [
            'Instructional Design Models (ADDIE)',
            'E-Learning Content Development',
            'Assessment and Evaluation Methods',
            'Corporate Training and Facilitation',
            'Educational Technology Tools'
        ],
        careerOpportunities: [
            'Instructional Designer',
            'Corporate Trainer',
            'E-Learning Specialist',
            'Curriculum Developer'
        ],
    };

    return <CourseLandingPageTemplate {...pageData} />;
};

export default Education;