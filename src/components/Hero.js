import React from 'react';
import './Hero.css';
import Slider from './Slider';

const Hero = () => {
  const handleEmailClick = () => {
    window.open('mailto:jamesdetailing01@gmail.com', '_blank');
  };

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-video-container">
          <video 
            autoPlay 
            muted 
            loop 
            className="hero-video"
            poster="https://images.unsplash.com/photo-1485291571150-772bcfc10da5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          >
            <source src="./videos/carbg.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title hero-title-hover">
              Professional Car Detailing
              <span className="highlight blue-glow"> Services</span>
            </h1>
          </div>
          <div className="hero-quote">
            <span>"Driven by detail, defined by perfection"</span>
          </div>
          <div className="hero-btn-container">
            <button className="email-btn" onClick={handleEmailClick}>
              <span className="email-gradient-text">Contact Us</span>
              <svg className="email-icon" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <div className="water-drops">
                <div className="drop drop-1"></div>
                <div className="drop drop-2"></div>
                <div className="drop drop-3"></div>
                <div className="drop drop-4"></div>
                <div className="drop drop-5"></div>
              </div>
            </button>
          </div>
        </div>
      </section>

      <section className="parallax-section" id="about">
        <div className="parallax-bg">
          <img 
            src="./images/carwash.jpg" 
            alt="Car detailing background"
            className="parallax-image"
          />
        </div>
        <div className="parallax-overlay"></div>
        <div className="parallax-content">
          <div className="content-container">
            <h2 className="section-title">Premium Detailing Excellence</h2>
            <h3 className="section-subtitle">Professional Automotive Care</h3>
            <p className="section-description">
            "Your car deserves more than just a wash it deserves perfection. Experience the art of automotive care with our premium car detailing service, where every detail matters."
            </p>
            
          </div>
        </div>
      </section>

      <Slider />
    </>
  );
};

export default Hero; 