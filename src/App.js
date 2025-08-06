// src/App.js
import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Slider from './components/Slider';
import PremiumServices from './components/Service';
import PricePlans from './components/Price';
import BeforeAfterSlider from './components/BefAft';
import ClientReviews from './components/ClientReviews';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Slider/>
      <PremiumServices/>
      <PricePlans/>
      <BeforeAfterSlider/>
       <ClientReviews />

    </div>
  );
}

export default App;
