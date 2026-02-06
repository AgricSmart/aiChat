import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Sprout, Users, Tractor, Mountain } from 'lucide-react';
import Navbar from './Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './OurApproach.css';

const OurApproach = () => {
  // Animation variants for section entries
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Animation variants for text and icons
  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="our-approach-page"
    >
      <Navbar />
      
      
      {/* Hero Section */}
      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="approach-hero"
      >
        <div className="hero-background" />
        <div className="hero-overlay" />
        <div className="hero-wrapper">
          <motion.div 
            variants={textVariants}
            className="hero-content"
          >
            <motion.span 
              className="hero-label"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              OUR APPROACH
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6,
                ease: "easeOut",
                delay: 0.4 
              }}
            >
              INNOVATIVE SOLUTIONS<br />
              FOR AGRICULTURAL<br />
              TRANSFORMATION
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="hero-description"
            >
              Bridging technology and agriculture to create sustainable, intelligent farming solutions.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Key Principles Section */}
      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="principles-section"
      >
        <div className="principles-header">
          <motion.h2 
            variants={textVariants}
            className="section-title"
          >
            OUR KEY PRINCIPLES
          </motion.h2>
          <motion.p 
            variants={textVariants}
            className="section-subtitle"
          >
            Transforming agriculture through technology, collaboration, and sustainability.
          </motion.p>
        </div>

        <div className="principles-grid">
          {[
            {
              icon: <Brain size={40} color="#9DC644" />,
              title: "AI-DRIVEN INSIGHTS",
              description: "Leveraging advanced machine learning to provide predictive, actionable agricultural intelligence.",
              color: "#9DC644"
            },
            {
              icon: <Sprout size={40} color="#8AB533" />,
              title: "SUSTAINABLE INNOVATION",
              description: "Developing technologies that reduce environmental impact and promote regenerative farming practices.",
              color: "#8AB533"
            },
            {
              icon: <Users size={40} color="#6CA024" />,
              title: "FARMER-CENTRIC DESIGN",
              description: "Co-creating solutions with farmers, ensuring our technologies address real-world agricultural challenges.",
              color: "#6CA024"
            },
            {
              icon: <Tractor size={40} color="#9DC644" />,
              title: "PRECISION AGRICULTURE",
              description: "Implementing targeted, data-driven approaches to optimize crop management and resource utilization.",
              color: "#9DC644"
            }
          ].map((principle, index) => (
            <motion.div 
              key={index}
              variants={sectionVariants}
              className="principle-card"
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <div className="principle-icon" style={{ color: principle.color }}>
                {principle.icon}
              </div>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Technology Integration Section */}
      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="technology-section"
      >
        <div className="technology-header">
          <Mountain size={40} color="#9DC644" />
          <motion.h2 
            variants={textVariants}
            className="section-title"
          >
            TECHNOLOGY INTEGRATION
          </motion.h2>
        </div>

        <div className="technology-content">
          <motion.div 
            variants={textVariants}
            className="technology-description"
          >
            <p>We integrate cutting-edge technologies to create comprehensive agricultural solutions:</p>
            <ul>
              <li>AI-powered crop health monitoring</li>
              <li>Robotic precision farming equipment</li>
              <li>Advanced environmental sensing</li>
              <li>Machine learning predictive models</li>
              <li>IoT-enabled smart farming infrastructure</li>
            </ul>
          </motion.div>
          <motion.div 
            variants={sectionVariants}
            className="technology-image"
          >
            <img 
              src="src/assets/women.jpg" 
              alt="Agricultural Technology Integration" 
            />
          </motion.div>
        </div>
      </motion.section>

      <Footer />
    </motion.div>
  );
};

export default OurApproach;