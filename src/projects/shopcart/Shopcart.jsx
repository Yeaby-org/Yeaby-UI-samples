import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import ProductGrid from './components/ProductGrid';
import './Shopcart.css';

const Shopcart = () => {
  return (
    <div className="shopcart-app">
      <Navbar />
      <Hero />
      <main className="shopcart-main">
        <FilterBar />
        <div className="shopcart-content-title">
          <h2>專為您挑選的耳機</h2>
        </div>
        <ProductGrid />
      </main>
    </div>
  );
};

export default Shopcart;
