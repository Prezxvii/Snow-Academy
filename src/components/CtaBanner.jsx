import React from 'react';
import { motion } from 'framer-motion'; // <-- Import motion
import { useNavigate } from 'react-router-dom';
import './CtaBanner.css';

const CtaBanner = () => {
  const navigate = useNavigate();

  const handleEnrollClick = () => {
    navigate('/signup'); 
  };
  
  // Define animation variants for the entire CTA block
  const ctaVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="cta-banner-section">
      <motion.div
        className="cta-content"
        variants={ctaVariants}
        initial="hidden"
        whileInView="visible" // Triggers when the banner comes into view
        viewport={{ once: true, amount: 0.5 }}
      >
        
        {/* Compelling Headline */}
        <h2 className="cta-headline">
          Ready to unlock your potential?
        </h2>
        
        {/* Subtext */}
        <p className="cta-subtext">
          Start learning today with free previews and 7-day access to your first course.
        </p>
        
        {/* Primary CTA Button - Added onClick handler */}
        <button 
          className="cta-button primary-cta-banner"
          onClick={handleEnrollClick}
        >
          Enroll Now & Get Started
        </button>

      </motion.div>
    </section>
  );
};

export default CtaBanner;