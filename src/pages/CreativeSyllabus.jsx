import React from 'react';
import SyllabusTemplate from '../components/SyllabusTemplate';

const CreativeSyllabus = () => {
    const courseData = {
        title: 'Creative Arts & Design',
        courseSlug: 'creative',
        curriculumHighlights: [
            'User Experience (UX) Design Principles',
            'Interface (UI) Prototyping in Figma',
            'Graphic Design and Branding',
            'Video Editing and Motion Graphics',
            'Digital Photography and Retouching'
        ],
    };

    return <SyllabusTemplate {...courseData} />;
};

export default CreativeSyllabus;