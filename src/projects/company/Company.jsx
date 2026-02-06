import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import './Company.css';

const Company = () => {
  return (
    <div className="cp-app">
      <Navbar />
      <Hero />
      <Services />
      <Team />
      <footer className="cp-footer">
        <p>&copy; 2026 TechTeam. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Company;
