import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SinglePageScroll from './components/SinglePageScroll';
import AI from './components/AI/AI';
import OurApproach from './components/OurApproach'; // Add this import
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<SinglePageScroll />} />
          <Route path="/ai" element={<AI />} />
          <Route path="/OurApproach" element={<OurApproach />} /> {/* Add this route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;