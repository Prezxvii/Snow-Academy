import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './CommunitySubPage.css'; 

// Icon from Community.jsx
const IconLightbulb = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px', verticalAlign: 'middle' }}><path d="M15 14c.2-1 .2-2 0-3a2 2 0 0 0-4 0c-.2 1-.2 2 0 3"></path><path d="M11 21h2"></path><path d="M12 21v-2"></path><path d="M12 2c-3.3 0-6 2.7-6 6 0 2.8 2.2 4.6 3.6 5.8s2.4 3.2 2.4 4.2h4c0-1-.8-3.4-2.4-4.2s-3.6-3-3.6-5.8c0-2.2 1.8-4 4-4 2.2 0 4 1.8 4 4"></path></svg>
);

const Mentorship = () => {
  return (
    <>
      <Header />
      <div className="page-content-wrapper">
        <div className="content-card">
          <h1>
            <IconLightbulb /> Peer Mentorship Program
          </h1>
          <p>
            Gain a competitive edge by connecting one-on-one with a seasoned graduate working in your target industry. Mentors provide personalized guidance that goes beyond the classroom, focusing on soft skills and career strategy.
          </p>
          
          <div className="detail-section">
            <h2>What Mentors Provide:</h2>
            <ul className="structured-list">
              <li>Career Roadmap: Develop a clear strategy for job searching, networking, and industry specialization.</li>
              <li>Portfolio Critique: Receive honest, detailed feedback on your projects from an industry professional.</li>
              <li>Interview Preparation: Practice technical and behavioral interviews with real-world scenarios.</li>
              <li>Networking: Get introductions to key contacts within your mentor's company or field.</li>
            </ul>
          </div>

          <button 
            className="page-cta-button primary-cta" 
            onClick={() => alert('Redirecting to Mentorship Application Portal.')}
          >
            Apply for Mentorship
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Mentorship;