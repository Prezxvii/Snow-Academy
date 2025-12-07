import React from 'react';
import { motion } from 'framer-motion'; // <-- Import motion
import './WhyChooseUs.css';

// Simple SVG Icons for the benefits
const IconTrendingUp = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);

const IconAward = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 18 17 23 15.79 13.88"></polyline></svg>
);

const IconZap = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

// Define animation variants for the features container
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
};

const WhyChooseUs = () => {
  const features = [
    {
      title: 'Career-Focused Curriculum',
      description: 'Our courses are built by industry leaders, focusing only on in-demand skills relevant to today’s job market.',
      icon: <IconTrendingUp />
    },
    {
      title: 'Certification and Portfolio',
      description: 'Earn a recognized certificate and build a professional portfolio with real-world projects to show employers.',
      icon: <IconAward />
    },
    {
      title: 'Real-Time Mentorship',
      description: 'Get live support and personalized feedback from expert mentors, ensuring you never get stuck.',
      icon: <IconZap />
    },
  ];

  return (
    <section className="why-choose-us-section">
      <motion.h2 // Animation on the title
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        Why Choose Us?
      </motion.h2>
      <motion.p // Animation on the subtitle
        className="section-subtitle"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Your success is our priority. See what sets Snow Academy apart.
      </motion.p>
      
      <motion.div
        className="features-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible" // Triggers when container comes into view
        viewport={{ once: true, amount: 0.3 }}
      >
        {features.map((feature, index) => (
          <motion.div key={index} className="feature-card" variants={cardVariants}>
            <div className="feature-icon-wrapper">
              {feature.icon}
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default WhyChooseUs;