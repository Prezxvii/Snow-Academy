import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import Login from './pages/Login'; 

// --- Primary Page Imports ---
import Courses from './pages/Courses'; 
import About from './pages/About';
import Community from './pages/Community';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';

// --- COURSE CATEGORY PAGE IMPORTS ---
import Technology from './pages/Technology';
import Business from './pages/Business';
import Creative from './pages/Creative';
import Health from './pages/Health';
import Education from './pages/Education';

// --- SYLLABUS PAGE IMPORTS ---
import TechnologySyllabus from './pages/TechnologySyllabus';
import BusinessSyllabus from './pages/BusinessSyllabus';
import CreativeSyllabus from './pages/CreativeSyllabus';
import HealthSyllabus from './pages/HealthSyllabus';
import EducationSyllabus from './pages/EducationSyllabus';

// --- NEW COMMUNITY SUB-PAGE IMPORTS ---
import Discord from './pages/Discord';
import Mentorship from './pages/Mentorship';
import Workshops from './pages/Workshops';
import JobBoard from './pages/JobBoard';
// ----------------------------------------

import './App.css'; 

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          
          {/* Authentication & Home Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} /> 
          
          {/* Primary Navigation Routes */}
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/community" element={<Community />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* --- COURSE LANDING PAGE ROUTES --- */}
          <Route path="/courses/technology" element={<Technology />} />
          <Route path="/courses/business" element={<Business />} />
          <Route path="/courses/creative" element={<Creative />} />
          <Route path="/courses/health" element={<Health />} />
          <Route path="/courses/education" element={<Education />} />
          
          {/* --- SYLLABUS ROUTES --- */}
          <Route path="/courses/technology/syllabus" element={<TechnologySyllabus />} />
          <Route path="/courses/business/syllabus" element={<BusinessSyllabus />} />
          <Route path="/courses/creative/syllabus" element={<CreativeSyllabus />} />
          <Route path="/courses/health/syllabus" element={<HealthSyllabus />} />
          <Route path="/courses/education/syllabus" element={<EducationSyllabus />} />
          
          {/* --- NEW COMMUNITY SUB-ROUTES --- */}
          <Route path="/community/discord" element={<Discord />} />
          <Route path="/community/mentorship" element={<Mentorship />} />
          <Route path="/community/workshops" element={<Workshops />} />
          <Route path="/community/jobs" element={<JobBoard />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;