import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Brain, BotMessageSquare } from 'lucide-react';
import './Navbar.css';

const NavLink = ({ to, onClick, children }) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault();
      
      // If already on the home page, scroll directly
      if (window.location.pathname === '/') {
        onClick();
      } 
      // If on another page, navigate first, then scroll
      else {
        navigate('/');
        setTimeout(() => {
          onClick();
        }, 100); // Small delay to ensure the page loads
      }
    }
  };

  return (
    <div className="navbar-links-wrapper">
      <Link 
        to={to || "#"} 
        onClick={handleClick}
      >
        {children}
        <span className="link-underline"></span>
      </Link>
    </div>
  );
};

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollPosition, setLastScrollPosition] = useState(0);

  const handleScroll = () => {
    const container = document.querySelector('.single-page-scroll') || 
                      document.querySelector('.our-approach-page');
    if (!container) return;

    const currentScrollPosition = container.scrollTop;

    if (currentScrollPosition <= 100) {
      setIsVisible(true);
    } 
    else if (currentScrollPosition > lastScrollPosition && currentScrollPosition > 100) {
      setIsVisible(false);
    } 
    else if (currentScrollPosition < lastScrollPosition) {
      setIsVisible(true);
    }

    setLastScrollPosition(currentScrollPosition);
  };

  useEffect(() => {
    const container = document.querySelector('.single-page-scroll') || 
                       document.querySelector('.our-approach-page');
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [lastScrollPosition]); 

  return (
    <nav className={`navbar ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="navbar-logo">
        <Link to="/" className="logo-link">
          <Brain size={32} color="white" />
          <span className="logo-text">NeuroCrop</span>
        </Link>
      </div>
      <div className="navbar-links">
        <NavLink onClick={() => window.scrollToMission?.()}>
          OUR MISSION
        </NavLink>
        
        <NavLink onClick={() => window.scrollToMethods?.()}>
          OUR METHODS
        </NavLink>
        
        <NavLink onClick={() => window.scrollToProducts?.()}>
          OUR PRODUCTS
        </NavLink>
        
        <NavLink to="/ai">
          <BotMessageSquare size={25} />
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;