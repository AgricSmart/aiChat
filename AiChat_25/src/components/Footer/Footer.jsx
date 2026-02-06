import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Brain, BotMessageSquare } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const navigate = useNavigate();

  const scrollToSection = (section) => {
    // If we're not on the home page, navigate first
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (window[`scrollTo${section}`]) {
          window[`scrollTo${section}`]();
        }
      }, 100); // Small delay for page transition
    } else {
      // If already on home page, scroll directly
      if (window[`scrollTo${section}`]) {
        window[`scrollTo${section}`]();
      }
    }
  };

  const handleSectionClick = (e, section) => {
    e.preventDefault();
    scrollToSection(section);
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <Brain size={40} color="#002C5B" />
          <h2>NeuroCrop</h2>
        </div>
        <div className="footer-divider"></div>
        <nav className="footer-nav">
          <a href="#" onClick={(e) => handleSectionClick(e, 'Hero')}>HOME</a>
          <a href="#" onClick={(e) => handleSectionClick(e, 'Mission')}>OUR MISSION</a>
          <a href="#" onClick={(e) => handleSectionClick(e, 'Methods')}>OUR METHODS</a>
          <a href="#" onClick={(e) => handleSectionClick(e, 'Products')}>OUR PRODUCTS</a>
          <Link to="/OurApproach">OUR APPROACH</Link>
          <Link to="/ai" className="ai-link" title="AI Chat">
            <BotMessageSquare size={20} />
          </Link>
        </nav>
        <div className="footer-bottom">
          <span className="copyright">COPYRIGHT © 2015 - {new Date().getFullYear()} NEUROCROP</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;