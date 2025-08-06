import React from "react";
import Tilt from "react-parallax-tilt";
import "./Price.css";

const PricePlans = () => {
  return (
    <section className="pricing-section">
      <h2 className="pricing-title">Choose Your Plan</h2>
      <div className="pricing-cards">
        {/* Essential Plan */}
        <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={1500}>
          <div className="pricing-card">
            <h3>Essential</h3>
            <div className="price">$170</div>
            <ul>
              <li>Basic Interior Cleaning</li>
              <li>Exterior Wash</li>
              <li>Tyre Shine</li>
            </ul>
            <button className="price-btn">Select</button>
          </div>
        </Tilt>

        {/* Premium Plan */}
        <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={1500}>
          <div className="pricing-card">
            <h3>Premium</h3>
            <div className="price">$200</div>
            <ul>
              <li>Full Interior Detail</li>
              <li>Hand Wax + Polish</li>
              <li>Engine Bay Cleaning</li>
            </ul>
            <button className="price-btn">Most Popular</button>
          </div>
        </Tilt>

        {/* Ultimate Plan */}
        <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={1500}>
          <div className="pricing-card">
            <h3>Ultimate</h3>
            <div className="price">$250</div>
            <ul>
              <li>Complete Inside-Out</li>
              <li>Paint Protection Coating</li>
              <li>Underbody Cleaning</li>
            </ul>
            <button className="price-btn">Select</button>
          </div>
        </Tilt>
      </div>
    </section>
  );
};

export default PricePlans;
