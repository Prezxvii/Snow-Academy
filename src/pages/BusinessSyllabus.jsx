import React from 'react';
import SyllabusTemplate from '../components/SyllabusTemplate';

const BusinessSyllabus = () => {
    const courseData = {
        title: 'Business Strategy & Finance',
        courseSlug: 'business',
        curriculumHighlights: [
            'Advanced Financial Modeling',
            'Project Management (PMP/Scrum)',
            'Market Research and Analytics',
            'Corporate Strategy and Leadership',
            'Business Law Fundamentals'
        ],
    };

    return <SyllabusTemplate {...courseData} />;
};

export default BusinessSyllabus;