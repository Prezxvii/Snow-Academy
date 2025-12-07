import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer'; 
import './GenericPage.css';

const GenericPage = ({ title, content }) => {
  return (
    <>
      {/* Include Header and Footer for site consistency */}
      <Header /> 
      
      <div className="generic-page-container">
        <h1 className="generic-page-title">{title}</h1>
        <p className="generic-page-content">{content}</p>
        
        <div className="generic-page-placeholder">
            {/* Placeholder to visually fill the page */}
            <p>This page content is under development. Please check back soon!</p>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default GenericPage;