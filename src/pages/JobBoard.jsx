import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './CommunitySubPage.css'; 

// Icon from Community.jsx
const IconClipboard = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px', verticalAlign: 'middle' }}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M15 2H9a1 1 0 0 0-1 1v1h8V3a1 1 0 0 0-1-1z"></path></svg>
);

const JobBoard = () => {
  return (
    <>
      <Header />
      <div className="page-content-wrapper">
        <div className="content-card">
          <h1>
            <IconClipboard /> Exclusive Alumni Job Board
          </h1>
          <p>
            The Job Board is your gateway to vetted opportunities from our network of hiring partners. These employers trust the quality of Snow Academy graduates and actively recruit our alumni.
          </p>
          
          <div className="detail-section">
            <h2>Why Use Our Job Board?</h2>
            <ul style={{ listStyle: 'disc', textAlign: 'left', maxWidth: '700px', margin: '0 auto' }}>
              <li>Quality Control: Listings are curated and irrelevant or expired posts are quickly removed.</li>
              <li>Direct Submissions: Many listings allow direct submission to hiring managers, bypassing public application portals.</li>
              <li>Opportunities: Includes entry-level roles, internships, and mid-level positions.</li>
              <li>Exclusive Access: Only available to currently enrolled students and verified alumni.</li>
            </ul>
          </div>

          <button 
            className="page-cta-button primary-cta" 
            onClick={() => alert('Redirecting to the authenticated Job Board Portal.')}
          >
            Access Job Listings (Login Required)
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default JobBoard;