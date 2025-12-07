import React from 'react';
import CourseLandingPageTemplate from '../components/CourseLandingPageTemplate';
// --- Import the MP4 file to get its URL path from the bundler ---
import creativeVideoURL from '../assets/creative_design_loop.mp4'; 

const Creative = () => {
    
    const pageData = {
        title: 'Creative Arts & Design',
        tagline: 'Transform ideas into visually compelling experiences through UX/UI, Graphic Design, and Content Creation.',
        
        // --- PASSING THE VIDEO ELEMENT TO THE 'image' PROP ---
        image: (
            <video 
                src={creativeVideoURL} 
                alt="Creative Arts and Design" 
                className="template-hero-image"
                autoPlay 
                loop 
                muted
                playsInline
            />
        ),
        
        backgroundVideo: creativeVideoURL, 
        courseSlug: 'creative', // CRITICAL: Used for /courses/creative/syllabus route
        
        overview: 'This section focuses on the principles and practice of visual communication and user experience. Master tools like Figma, Adobe Creative Suite, and learn design thinking to create interfaces, branding, and content that captivate and convert.',
        curriculumHighlights: [
            'User Experience (UX) Design Principles',
            'Interface (UI) Prototyping in Figma',
            'Graphic Design and Branding',
            'Video Editing and Motion Graphics',
            'Digital Photography and Retouching'
        ],
        careerOpportunities: [
            'UX/UI Designer',
            'Graphic Designer',
            'Content Creator',
            'Product Designer'
        ],
    };

    return <CourseLandingPageTemplate {...pageData} />;
};

export default Creative;