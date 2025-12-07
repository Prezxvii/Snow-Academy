import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import Header from '../components/Header';
import Footer from '../components/Footer';
import './FAQ.css';

// --- SVG ICON COMPONENT (Lightbulb for answers) ---
const IconLightbulb = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px', verticalAlign: 'middle' }}><path d="M15 14c.2-1 .2-2 0-3a2 2 0 0 0-4 0c-.2 1-.2 2 0 3"></path><path d="M11 21h2"></path><path d="M12 21v-2"></path><path d="M12 2c-3.3 0-6 2.7-6 6 0 2.8 2.2 4.6 3.6 5.8s2.4 3.2 2.4 4.2h4c0-1-.8-3.4-2.4-4.2s-3.6-3-3.6-5.8c0-2.2 1.8-4 4-4 2.2 0 4 1.8 4 4"></path></svg>
);


// --- Data for the FAQ items ---
const faqData = [
  { 
    question: 'What is Snow Academy’s teaching philosophy?', 
    answer: 'Our philosophy is "Learn by Doing." We focus heavily on hands-on projects, real-world case studies, and continuous feedback from industry mentors to ensure job-readiness.'
  },
  { 
    question: 'How long do the full-stack bootcamps take?', 
    answer: 'Our full-time intensive bootcamps typically take 12 weeks to complete. We also offer part-time tracks that extend to 24 weeks for greater flexibility.'
  },
  { 
    question: 'Do I need a technical background to enroll?', 
    answer: 'No prior technical experience is required for most of our introductory courses. We start with the fundamentals and build up systematically. For advanced tracks, prerequisites are clearly listed.'
  },
  { 
    question: 'What kind of career support is offered?', 
    answer: 'We offer extensive career services, including resume reviews, interview prep workshops, and dedicated job placement assistance. We also provide lifetime access to our exclusive job board.'
  },
  { 
    question: 'What is the cost of tuition?', 
    answer: 'Tuition varies by course length and track (full-time vs. part-time). Please visit the "Courses" page for detailed pricing. We offer flexible payment plans and scholarship opportunities.'
  },
];


// --- Component for a single expandable FAQ item ---
const FaqItem = ({ question, answer, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Animation variants for the answer content
  const answerVariants = {
    open: { 
        opacity: 1, 
        height: "auto",
        paddingTop: "20px", // Adds padding smoothly
        transition: {
            opacity: { duration: 0.3 },
            height: { duration: 0.4 } 
        } 
    },
    closed: { 
        opacity: 0, 
        height: 0,
        paddingTop: "0px", // Removes padding smoothly
        transition: {
            opacity: { duration: 0.1 },
            height: { duration: 0.3 }
        }
    },
  };

  return (
    <motion.div 
      className="faq-item"
      // Fade in the items slightly staggered on page load
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 + 0.5 }} // Start animation after header/hero
    >
      {/* Clickable question bar */}
      <button className="faq-question-button" onClick={() => setIsOpen(!isOpen)}>
        <span className="faq-question-text">{question}</span>
        {/* Animated Chevron Icon */}
        <motion.span 
          className="faq-chevron"
          animate={{ rotate: isOpen ? 180 : 0 }} // Rotate icon on open/close
          transition={{ duration: 0.3 }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </motion.span>
      </button>

      {/* AnimatePresence manages the transition when the element is added/removed */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="faq-answer-container"
            key="content" 
            variants={answerVariants}
            initial="closed"
            animate="open"
            exit="closed" 
          >
            <p className="faq-answer-text">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


const FAQ = () => {
  return (
    <>
      <Header />
      <div className="faq-page-container">
        
        {/* Hero Section for FAQ */}
        <motion.section 
            className="faq-hero"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
          {/* FIX: Replaced emoji with IconLightbulb component */}
          <h1 className="faq-title">
            <IconLightbulb /> Frequently Asked Questions 
          </h1>
          <p className="faq-subtitle">Everything you need to know about our courses, career support, and community.</p>
        </motion.section>

        {/* Main Accordion Section */}
        <section className="faq-accordion-section">
          <div className="faq-grid">
            {faqData.map((item, index) => (
              <FaqItem 
                key={index}
                question={item.question}
                answer={item.answer}
                index={index} // Pass index for staggered initial animation
              />
            ))}
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
};

export default FAQ;