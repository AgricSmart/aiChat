import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './BarCarousel.css';

const BarCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  const carouselItems = [
    {
      title: "Increased Crop Yields",
      description: "Our AI solutions have helped farmers increase yields by up to 25% through optimized resource allocation and early issue detection.",
      color: "#9DC644"
    },
    {
      title: "Water Conservation",
      description: "Precision irrigation guided by neural networks reduces water usage by 30% while maintaining or improving crop health.",
      color: "#7FAC2C"
    },
    {
      title: "Operational Efficiency",
      description: "Automated monitoring and predictive analytics reduce manual labor requirements and streamline farming operations.",
      color: "#65882B"
    },
    {
      title: "Sustainable Farming",
      description: "Data-driven agriculture minimizes environmental impact through reduced chemical usage and optimal resource management.",
      color: "#4A661F"
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, carouselItems.length]);

  // Pause auto-play on hover
  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? carouselItems.length - 1 : prevIndex - 1
    );
  };

  return (
    <div 
      className="bar-carousel" 
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave}
    >
      <div className="carousel-header">
        <h3>KEY IMPACTS</h3>
        <div className="carousel-controls">
          <button className="control-button" onClick={prevSlide}>
            <ArrowLeft size={20} />
          </button>
          <button className="control-button" onClick={nextSlide}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      
      <div className="carousel-track">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentIndex}
            className="carousel-item"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            style={{ borderColor: carouselItems[currentIndex].color }}
          >
            <h4>{carouselItems[currentIndex].title}</h4>
            <p>{carouselItems[currentIndex].description}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="carousel-indicators">
        {carouselItems.map((_, index) => (
          <div 
            key={index} 
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            style={{ backgroundColor: index === currentIndex ? carouselItems[index].color : '#ddd' }}
          />
        ))}
      </div>
    </div>
  );
};

export default BarCarousel;