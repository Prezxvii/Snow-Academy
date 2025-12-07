import React from 'react';
import SyllabusTemplate from '../components/SyllabusTemplate';
// Import the raw data object
import { technologyCourseData } from './Technology'; 

const TechnologySyllabus = () => {
    
    // --- CHANGE: Removed destructuring and manual object creation ---
    // Now we pass the entire imported data object directly to the template
    return <SyllabusTemplate {...technologyCourseData} />;
};

export default TechnologySyllabus;