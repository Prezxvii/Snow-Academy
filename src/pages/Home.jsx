import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import WhyChooseUs from '../components/WhyChooseUs';
import CtaBanner from '../components/CtaBanner';
import Footer from '../components/Footer'; 

const Home = () => {
  return (
    <div className="home-page-container">
      {/* 1. Sticky Header */}
      <Header />
      
      {/* 2. Hero Section */}
      <Hero />

      {/* 3. How It Works Section */}
      <HowItWorks /> 

      {/* 4. Why Choose Us Section */}
      <WhyChooseUs /> 

      {/* 5. Final CTA Banner */}
      <CtaBanner /> 

      {/* 6. Footer */}
      <Footer /> 
      
    </div>
  );
};

export default Home;