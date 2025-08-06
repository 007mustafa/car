import React from "react";
import "./ClientReviews.css";

const reviews = [
  {
    name: "Ayaan Khan",
    text: "Exceptional service and attention to detail. My car looks brand new!",
    rating: 5,
  },
  {
    name: "Zara Malik",
    text: "They did a wonderful job! Highly professional and timely.",
    rating: 4,
  },
  {
    name: "Hamza Sheikh",
    text: "Superb quality and affordable pricing. Definitely recommended.",
    rating: 5,
  },
];

const ClientReviews = () => {
  return (
    <section className="client-review-section">
      <h2 className="review-title">What Our Clients Say</h2>
      <div className="review-cards">
        {reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <p className="review-text">"{review.text}"</p>
            <div className="review-stars">
              {Array.from({ length: review.rating }).map((_, i) => (
                <span key={i}>★</span>
              ))}
              {Array.from({ length: 5 - review.rating }).map((_, i) => (
                <span key={i} className="empty">☆</span>
              ))}
            </div>
            <p className="review-name">- {review.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientReviews;
