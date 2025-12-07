import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './CommunitySubPage.css'; 

// Icon from Community.jsx
const IconCalendar = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px', verticalAlign: 'middle' }}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

const Workshops = () => {
  return (
    <>
      <Header />
      <div className="page-content-wrapper">
        <div className="content-card">
          <h1>
            <IconCalendar /> Monthly Workshops & Live Events
          </h1>
          <p>
            Stay ahead of the curve with exclusive monthly workshops designed to cover advanced topics, emerging technologies, and critical career skills that are not part of the core curriculum.
          </p>
          
          <div className="detail-section">
            <h2>What We Cover:</h2>
            <ul style={{ listStyle: 'disc', textAlign: 'left', maxWidth: '700px', margin: '0 auto' }}>
                <li>Advanced Tech Deep Dives: Topics like serverless computing, advanced machine learning pipelines, or complex animation frameworks.</li>
                <li>Soft Skills Series: Mastering professional communication, team leadership, and effective meeting practices.</li>
                <li>Career Clinics: Focused sessions on salary negotiation, portfolio creation, and personal branding.</li>
                <li>Networking Events: Structured virtual events for peer and alumni connection.</li>
            </ul>
          </div>

          <button 
            className="page-cta-button secondary-cta" 
            onClick={() => alert('Redirecting to registration portal.')}
          >
            View Full Calendar & Register
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Workshops;