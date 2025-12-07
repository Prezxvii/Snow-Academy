import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Contact.css'; 

const Contact = () => {
  return (
    <>
      <Header />
      <div className="contact-page-container">
        
        {/* Section 1: Hero */}
        <section className="contact-hero">
          <h1 className="contact-title">Get In Touch</h1>
          <p className="contact-subtitle">
            Whether you have questions about a course or just want to say hello, we're here to help.
          </p>
        </section>

        {/* Section 2: Contact Form & Info */}
        <section className="contact-details-grid">
          
          {/* Contact Information Column */}
          <div className="contact-info">
            <h2>Our Contact Information</h2>
            <div className="info-item">
              <h4>Email Support</h4>
              <p>For admissions or general inquiries:</p>
              <a href="mailto:Snow_Academy@bootcamp.com">Snow_Academy@bootcamp.com</a>
            </div>
            
            <div className="info-item">
              <h4>Phone</h4>
              <p>Call us Monday - Friday, 9am - 5pm EST:</p>
              <a href="tel:5551234567">(555) 123-4567</a>
            </div>

            <div className="info-item">
              <h4>Headquarters</h4>
              <p>129 West 29th Street, 5th Floor, New York, NY 10001, USA</p>
            </div>
          </div>
          
          {/* Contact Form Column */}
          <div className="contact-form-container">
            <h2>Send Us a Message</h2>
            <form className="contact-form">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email Address" required />
              <select required>
                <option value="">I am interested in...</option>
                <option value="admissions">Admissions</option>
                <option value="curriculum">Curriculum Details</option>
                <option value="partnership">Partnership Inquiry</option>
                <option value="other">Other Inquiry</option>
              </select>
              <textarea placeholder="Your Message" rows="5" required></textarea>
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>

        </section>

      </div>
      <Footer />
    </>
  );
};

export default Contact;