import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Education from './pages/Education';
import { BottomNav } from './components/BottomNav';

const App: React.FC = () => {
  return (
    <Router>
      <div className="max-w-[480px] mx-auto min-h-screen bg-background-dark shadow-2xl relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Navigate to="/" replace />} /> {/* Placeholder route */}
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
};

export default App;
