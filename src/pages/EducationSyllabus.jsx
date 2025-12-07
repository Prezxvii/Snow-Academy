import React from 'react';
import SyllabusTemplate from '../components/SyllabusTemplate';

const EducationSyllabus = () => {
    const courseData = {
        title: 'Education & Professional Development',
        courseSlug: 'education',
        curriculumHighlights: [
            'Instructional Design Models (ADDIE)',
            'E-Learning Content Development',
            'Assessment and Evaluation Methods',
            'Corporate Training and Facilitation',
            'Educational Technology Tools'
        ],
    };

    return <SyllabusTemplate {...courseData} />;
};

export default EducationSyllabus;