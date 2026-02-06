import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Cog, Notebook as Robot, Brain, Users, Mountain } from 'lucide-react';
import Footer from '../components/Footer/Footer';
import './SinglePageScroll.css';
import Navbar from './Navbar/Navbar';
import BarCarousel from './BarCarousel';

const SinglePageScroll = () => {
  const scrollRef = useRef(null);
  const heroRef = useRef(null);
  const missionRef = useRef(null);
  const methodsRef = useRef(null);
  const productsRef = useRef(null);
  const footerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    container: scrollRef,
  });

  // Continuous scroll animations
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 1]);
  const heroTranslateY = useTransform(scrollYProgress, [0, 0.25], [0, -50]);

  const missionScale = useTransform(scrollYProgress, [0.25, 0.5], [0.95, 1]);
  const missionOpacity = useTransform(scrollYProgress, [0.25, 0.5], [1, 1]);
  const missionTranslateY = useTransform(scrollYProgress, [0.25, 0.5], [50, 0]);

  const methodsScale = useTransform(scrollYProgress, [0.5, 0.75], [0.95, 1]);
  const methodsOpacity = useTransform(scrollYProgress, [0.5, 0.75], [1, 1]);
  const methodsTranslateX = useTransform(scrollYProgress, [0.5, 0.75], [50, 0]);

  const productsScale = useTransform(scrollYProgress, [0.75, 1], [0.95, 1]);
  const productsOpacity = useTransform(scrollYProgress, [0.75, 1], [1, 1]);
  const productsTranslateX = useTransform(scrollYProgress, [0.75, 1], [50, 0]);
  
  const sectionVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      scale: 0.95 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const competencyVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      rotateX: -15 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      transition: { 
        duration: 0.3 
      }
    }
  };

  // Scroll to section function with animation
  const scrollToSection = (elementRef) => {
    // First, ensure we're applying the proper animation effect
    if (elementRef.current) {
      // Create a temporary animated class for the section
      
      // Apply the animation by scrolling to the section
      elementRef.current?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Add refs to window for global access with improved animation
  useEffect(() => {
    window.scrollToHero = () => scrollToSection(heroRef);
    window.scrollToMission = () => scrollToSection(missionRef);
    window.scrollToMethods = () => scrollToSection(methodsRef);
    window.scrollToProducts = () => scrollToSection(productsRef);
    window.scrollToFooter = () => scrollToSection(footerRef);
  
  return () => {
    window.scrollToHero = undefined;
    window.scrollToMission = undefined;
    window.scrollToMethods = undefined;
    window.scrollToProducts = undefined;
    window.scrollToFooter = undefined;
  };
}, []);
  return (
    
    <motion.div 
      ref={scrollRef} 
      className="single-page-scroll"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
        <Navbar/>
     {/* Hero Section with Improved Positioning */}
<motion.div 
  ref={heroRef} 
  className="hero"
  style={{
    scale: heroScale,
    opacity: heroOpacity,
    translateY: heroTranslateY
  }}
>
  <div className="hero-background" />
  <div className="hero-overlay" />
  <div className="hero-wrapper">
    <div className="hero-content">
      <motion.div 
        className="hero-text"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ 
          duration: 0.8, 
          ease: "easeOut",
          delay: 0.2 
        }}
      >
        <motion.span 
          className="hero-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          OUR PURPOSE
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.6,
            ease: "easeOut",
            delay: 0.6 
          }}
        >
          ENHANCING<br />
          AGRICULTURAL<br />
          PRODUCTIVITY WITH<br />
          NEURAL INTELLIGENCE.
        </motion.h1>
        <motion.div 
          className="hero-features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {['AI-Powered Farming Solutions.', 
            'Maximizing Crop Yields Sustainably.', 
            'Data-Driven Decision Making.', 
            'Transforming Modern Agriculture.'].map((feature, index) => (
            <motion.p 
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.2 + (index * 0.1) }}
            >
              {feature}
            </motion.p>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
        >
          <motion.div
  className="cta-button-container"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1.6 }}
>
  <Link to="/OurApproach" className="cta-button">OUR APPROACH</Link>
</motion.div>
        </motion.div>
      </motion.div>
    </div>
  </div>
</motion.div>
      {/* Mission Section with Initial and Scroll Animations */}
      <motion.section 
        ref={missionRef} 
        className="mission-section"
        style={{
          scale: missionScale,
          opacity: missionOpacity,
          translateY: missionTranslateY
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.div 
          className="mission-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          <h1>OUR MISSION IS TO HARNESS<br />
              <span className="highlight">ARTIFICIAL INTELLIGENCE</span> TO<br />
              REVOLUTIONIZE FARMING<br />
              PRODUCTIVITY WORLDWIDE.</h1>
        </motion.div>
        
        <div className="mission-content">
          <div className="mission-section">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: false }}
            >
              <span className="section-label">OUR MISSION</span>
              <h2>WHY IT MATTERS</h2>
            </motion.div>
            <div className="content-grid">
              <div className="left-content">
              <motion.div 
                className="text-content"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: false }}
              >
                <p>We're NeuroCrop, a team of innovators driven to transform agriculture by creating AI-powered machinery solutions for modern farming.</p>
                <p>We empower farmers to achieve greater productivity with sustainable practices: optimize resource usage, streamline farming operations, and improve crop yields season after season.</p>
                <p>We believe that precise data-driven insights – plant-by-plant and field-by-field – lead to significant productivity gains.</p>
                <p>We aren't just developing technology; we are creating real-world impact through innovation. By providing farmers with intelligent tools and actionable insights, we're building a future where productivity and sustainability coexist.</p>
              </motion.div>
                <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      viewport={{ once: false }}
    >
      <BarCarousel />
    </motion.div>
    </div>
              <motion.div 
                className="image-grid"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: false }}
              >
                {['src/assets/professional.jpg', 
                  'src/assets/data.jpg'].map((src, index) => (
                  <motion.img 
                    key={index}
                    src={src} 
                    alt={`Mission image ${index + 1}`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Methods Section with Initial and Scroll Animations */}
      <motion.section 
        ref={methodsRef} 
        className="methods-section"
        style={{
          scale: methodsScale,
          opacity: methodsOpacity,
          translateX: methodsTranslateX
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.div 
          className="methods-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          <motion.div 
            className="methods-icon"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Cog className="icon" size={40} color="#9DC644" />
          </motion.div>
          <span className="methods-label">OUR METHODS</span>
          <h1 className="methods-title">NEURAL TECHNOLOGY<br />FOR SMARTER<br />AGRICULTURE</h1>
          <div className="header-content">
            <h2>Agriculture is the perfect arena for artificial intelligence and robotics innovation.</h2>
            <p>If you're seeking to make a meaningful impact, you've found your opportunity. We develop cutting-edge neural networks and machine learning models that transform agricultural productivity. Our team combines deep learning, computer vision, and precision robotics to create intelligent systems that analyze, predict, and optimize farming operations worldwide. We're just beginning this revolutionary journey; are you ready to join us?</p>
          </div>
        </motion.div>

        <motion.div 
          className="quote-section"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          <blockquote>
            "We develop solutions that maximize productivity, enhance resource efficiency, and increase farm profitability through the power of neural intelligence."
          </blockquote>
        </motion.div>

        <motion.div 
          className="core-competencies"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {[
            {
              icon: <Brain size={40} color="#9DC644" />,
              title: "MACHINE LEARNING\n& AI\nDEVELOPMENT",
              description: "From our inception, we've built sophisticated AI models that process vast amounts of agricultural data to deliver actionable insights. Our rapid development cycles allow us to continuously improve our neural networks based on real-world field data, ensuring our technology evolves alongside farming needs.",
              image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
            },
            {
              icon: <Robot size={40} color="#9DC644" />,
              title: "PRECISION\nAGRICULTURE",
              description: "Our interdisciplinary teams combine AI expertise with agricultural knowledge to develop transformative farming technologies. We're constantly pushing boundaries, testing in real-world conditions, and refining our systems to deliver unprecedented precision and efficiency in agricultural operations.",
              image: "https://images.unsplash.com/photo-1662348316911-d6aef85f8560?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRyb25lJTIwaW4lMjBhZ3JpY3xlbnwwfHwwfHx8MA%3D%3D"
            },
            {
              icon: <Users size={40} color="#9DC644" />,
              title: "DATA-DRIVEN\nINSIGHTS",
              description: "Farmers are at the heart of everything we design. We spend time in the fields, collecting data and understanding real agricultural challenges. By analyzing field conditions, crop health, soil composition, and weather patterns, we translate complex data into simple, actionable recommendations that boost productivity and reduce resource waste.",
              image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
            }
          ].map((competency, index) => (
            <motion.div 
              key={index}
              className="competency"
              variants={competencyVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
              }}
            >
              <div className="competency-icon">
                {competency.icon}
              </div>
              <h3>{competency.title}</h3>
              <p>{competency.description}</p>
              <motion.img 
                src={competency.image} 
                alt={competency.title} 
                className="competency-image"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Products Section with improved animations */}
      <motion.section 
        ref={productsRef} 
        className="products-section"
        style={{
          scale: productsScale,
          opacity: productsOpacity,
          translateX: productsTranslateX
        }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.div 
          className="products-header"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: false }}
        >
          <div className="icon-container">
            <Mountain className="icon" size={40} color="#9DC644" />
          </div>
          <span className="section-label">OUR PRODUCTS</span>
          <h1>INTELLIGENT<br />SOLUTIONS FOR<br />MODERN FARMING</h1>
        </motion.div>

        <motion.div 
          className="products-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: false }}
        >
          <div className="product-description">
            <p>Building on our founders' vision - to revolutionize agricultural productivity through neural technology - we develop comprehensive end-to-end solutions. By combining deep agricultural expertise with advanced AI capabilities, we create products that enable farmers to work smarter, more efficiently, and more profitably while reducing environmental impact.</p>
          </div>

          <motion.div 
            className="media-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: false }}
          >
            <div className="media-content">
              <h2>NEURO-VISION™<br />IN THE MEDIA</h2>
              <div className="media-text">
                <p>In 2024, we unveiled our advanced crop monitoring platform – bringing <span className="highlight">NEUROCROP'S REVOLUTIONARY AI-POWERED NEURO-VISION™ TECHNOLOGY</span> to farms worldwide.</p>
                <p>NeuroCrop first introduced Neuro-Vision™ as the future of precision agriculture through interactive demonstrations at the <span className="highlight">2024 AGRICULTURAL TECHNOLOGY EXPO IN CHICAGO</span>.</p>
              </div>
            </div>
            <div className="video-container">
              <iframe 
                width="100%" 
                height="315" 
                src="https://www.youtube.com/embed/your-video-id" 
                title="Neuro-Vision™ Technology" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>

          <motion.div 
            className="challenge-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: false }}
          >
            <div className="challenge-content">
              <div className="challenge-text">
                <h2>THE CHALLENGE</h2>
                <p>Today's farmers face increasing pressure to produce more food with fewer resources. Traditional farming methods often involve blanket approaches to irrigation, fertilization, and pest control that are inefficient and wasteful. Without precise data and insights, farmers struggle to optimize their operations and maximize productivity while remaining environmentally responsible.</p>
              </div>
              <div className="challenge-image">
                <img 
                  src="https://plus.unsplash.com/premium_photo-1661962492248-a0b5fb53538c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGxhbnRhdGlvbnxlbnwwfHwwfHx8MA%3D%3D" 
                  alt="Plantation landscape" 
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="testimonials-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            viewport={{ once: false }}
          >
            <div className="testimonials-content">
              <blockquote>
                "Since implementing NeuroCrop's technology, we've reduced water usage by 30% while increasing our yield by 22%. The return on investment has been remarkable."
                <span className="author">- California almond and grape grower</span>
              </blockquote>
              <blockquote>
                "The predictive analytics from NeuroCrop have transformed how we make decisions. We can now anticipate issues before they become problems and optimize our operations accordingly."
                <span className="author">- Iowa corn and soybean farmer</span>
              </blockquote>
              <blockquote>
                "We used to spend countless hours monitoring crop health manually. With Neuro-Vision™, we get real-time insights and can focus our efforts where they're actually needed."
                <span className="author">- Texas wheat and cotton producer</span>
              </blockquote>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.footer ref={footerRef} className="footer-section">
         <Footer />
      </motion.footer>
    </motion.div>
  );
};

export default SinglePageScroll;