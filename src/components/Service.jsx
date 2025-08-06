import React from "react";
import "./Service.css";
import { FaCarSide, FaPumpSoap, FaStar } from "react-icons/fa";
import Tilt from "react-parallax-tilt";

const PremiumServices = () => {
  return (
    <section className="premium-section">
      <h2 className="section-title">Premium Detailing Services</h2>
      <div className="cards-container">
        <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={1500}>
          <div className="service-card">
            <FaPumpSoap className="service-icon" />
            <h3>Interior Detail</h3>
            <p>
              Deep cleaning of carpets, seats, dashboard, and upholstery. Brings back that fresh car feel.
            </p>
          </div>
        </Tilt>

        <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={1500}>
          <div className="service-card">
            <FaCarSide className="service-icon" />
            <h3>Exterior Detail</h3>
            <p>
              Includes washing, waxing, polishing, and protection. Makes your car shine like new.
            </p>
          </div>
        </Tilt>

        <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={1500}>
          <div className="service-card">
            <FaStar className="service-icon" />
            <h3>Complete Inside-Out</h3>
            <p>
              Full premium package. Every inch of your vehicle treated with the utmost care and quality.
            </p>
          </div>
        </Tilt>
      </div>
    </section>
  );
};

export default PremiumServices;
