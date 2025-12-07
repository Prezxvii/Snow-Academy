import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './CommunitySubPage.css'; 

// Icon from Community.jsx
const IconChat = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px', verticalAlign: 'middle' }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);

const Discord = () => {
  return (
    <>
      <Header />
      <div className="page-content-wrapper">
        <div className="content-card">
          <h1>
            <IconChat /> Real-Time Support on Discord
          </h1>
          <p>
            The Snow Academy Discord is your instant connection to classmates, TAs, and instructors. Get help when you need it most, participate in study groups, and join social channels to network with your cohort.
          </p>
          
          <div className="detail-section">
            <h2>Key Server Channels:</h2>
            <ul style={{ listStyle: 'disc', textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
              <li>#help-channels: Get quick fixes for environment setup and project roadblocks.</li>
              <li>#live-q&a: Scheduled daily drop-in sessions with teaching assistants.</li>
              <li>#course-tracks: Dedicated rooms for deeper discussions within each of the five course specialties.</li>
              <li>#events-lounge: Announcements for social mixers, contests, and game nights.</li>
            </ul>
          </div>

          <button 
            className="page-cta-button discord-cta" 
            onClick={() => window.open('YOUR_DISCORD_INVITE_LINK', '_blank')}
          >
            Connect to Discord Now
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Discord;