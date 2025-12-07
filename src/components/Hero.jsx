import React from 'react';
import { motion } from 'framer-motion'; 
// --- CRITICAL IMPORT: Need Link for navigation ---
import { Link } from 'react-router-dom'; 
import './Hero.css';
import heroVideo from '../assets/hero-loop.mp4'; 

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
        },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};


const Hero = () => {
  return (
    <section className="hero-section">
      
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="hero-background-video"
      >
        <source src={heroVideo} type="video/mp4" /> 
        Your browser does not support the video tag.
      </video>

      <div className="hero-background-blur"></div>

      {/* Apply motion to the entire content block */}
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        
        {/* Animated Headline */}
        <motion.h1 className="hero-headline" variants={itemVariants}>
          Learn new skills. <br/>
          Level up your future.
        </motion.h1>
        
        {/* Animated Subtext */}
        <motion.p className="hero-subtext" variants={itemVariants}>
          Snow Academy provides career-focused courses and real-time community chatrooms, 
          helping you track progress and master in-demand skills at your own pace.
        </motion.p>

        {/* Animated CTA Group */}
        <motion.div className="hero-cta-group" variants={itemVariants}>
          
          {/* Primary CTA: Goes to the main Courses page */}
          <Link to="/courses" className="cta-button primary-cta">
            Explore Courses
          </Link>
          
          {/* Secondary CTA: Goes to the Community page */}
          <Link to="/community" className="cta-button secondary-cta">
            Join Community
          </Link>
          
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;