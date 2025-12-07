import React from 'react';
import { motion } from 'framer-motion'; // <-- Import motion
import './HowItWorks.css';

// Simple SVG Icons for the steps (Modern, minimal style)
const IconBookOpen = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
);

const IconMonitor = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
);

const IconUsers = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

// Define animation variants for the steps container
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2, // Stagger delay for cards
        },
    },
};

// Define animation variants for individual cards
const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const HowItWorks = () => {
  const steps = [
    { 
      title: '1. Choose Your Path', 
      description: 'Browse our curated catalog of career-focused courses in Tech, Business, and Creative industries.',
      icon: <IconBookOpen />
    },
    { 
      title: '2. Learn Anytime, Anywhere', 
      description: 'Access video lessons, interactive quizzes, and project files right from your dashboard. Track your mastery.',
      icon: <IconMonitor />
    },
    { 
      title: '3. Join the Community', 
      description: 'Connect with peers and mentors in real-time chatrooms for feedback, support, and collaboration.',
      icon: <IconUsers />
    },
  ];

  return (
    <section className="how-it-works-section">
      <motion.h2 // Animation on the title
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        How It Works
      </motion.h2>
      <motion.p // Animation on the subtitle
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        The simple, three-step journey to mastering your new career.
      </motion.p>
      
      <motion.div
        className="steps-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible" // Triggers when container comes into view
        viewport={{ once: true, amount: 0.3 }}
      >
        {steps.map((step, index) => (
          <motion.div key={index} className="step-card" variants={cardVariants}>
            <div className="step-icon-wrapper">
              {step.icon}
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">{step.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default HowItWorks;