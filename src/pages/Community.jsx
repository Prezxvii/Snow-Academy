import React from 'react';
import { motion } from 'framer-motion'; 
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Community.css'; 

// --- SVG ICON COMPONENTS ---
const IconChat = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);
const IconLightbulb = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M15 14c.2-1 .2-2 0-3a2 2 0 0 0-4 0c-.2 1-.2 2 0 3"></path><path d="M11 21h2"></path><path d="M12 21v-2"></path><path d="M12 2c-3.3 0-6 2.7-6 6 0 2.8 2.2 4.6 3.6 5.8s2.4 3.2 2.4 4.2h4c0-1-.8-3.4-2.4-4.2s-3.6-3-3.6-5.8c0-2.2 1.8-4 4-4 2.2 0 4 1.8 4 4"></path></svg>
);
const IconCalendar = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);
const IconClipboard = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M15 2H9a1 1 0 0 0-1 1v1h8V3a1 1 0 0 0-1-1z"></path></svg>
);

// Variants for the main Hero text (staggered entrance on load)
const heroVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
        opacity: 1, 
        y: 0, 
        transition: { 
            duration: 0.6,
            staggerChildren: 0.2 
        } 
    },
};

// Variants for the card container (triggers children stagger on scroll)
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

// Variants for individual cards (slide up and fade in)
const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};


const Community = () => {
  return (
    <>
      <Header />
      <div className="community-page-container">
        
        {/* Section 1: Hero - Animate on component mount */}
        <motion.section 
          className="community-hero"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="community-title" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            Join Our Global Learning Network 
          </motion.h1>
          <motion.p className="community-subtitle" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            Connect with peers, mentors, and alumni across the globe. Your success is a collaborative effort.
          </motion.p>
        </motion.section>

        {/* Section 2: Ways to Engage - Animate on scroll into view */}
        <section className="community-engagement">
          <motion.h2
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.5 }}
             transition={{ duration: 0.5 }}
          >
            Find Your Support Group
          </motion.h2>

          <motion.div 
            className="engagement-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible" // Triggers stagger animation on scroll
            viewport={{ once: true, amount: 0.3 }} // Animation starts when 30% of grid is visible
          >
            
            <motion.div className="engagement-card" variants={cardVariants}>
              <h3><IconChat /> Discord Server</h3>
              <p>Instant chat support, study groups, and real-time Q&A sessions with instructors.</p>
              <a href="/community/discord" className="community-button primary">Join Discord</a>
            </motion.div>

            <motion.div className="engagement-card" variants={cardVariants}>
              <h3><IconLightbulb /> Peer Mentorship</h3>
              <p>Get matched with a seasoned alumni mentor to guide you through job applications and early career challenges.</p>
              <a href="/community/mentorship" className="community-button secondary">Learn More</a>
            </motion.div>

            <motion.div className="engagement-card" variants={cardVariants}>
              <h3><IconCalendar /> Monthly Workshops</h3>
              <p>Attend exclusive live sessions on advanced topics, career development, and networking strategies.</p>
              <a href="/community/workshops" className="community-button primary">View Calendar</a>
            </motion.div>

            <motion.div className="engagement-card" variants={cardVariants}>
              <h3><IconClipboard /> Job Board Access</h3>
              <p>Access curated job and internship opportunities shared exclusively within our alumni network.</p>
              <a href="/community/jobs" className="community-button secondary">See Listings</a>
            </motion.div>

          </motion.div>
        </section>

      </div>
      <Footer />
    </>
  );
};

export default Community;









