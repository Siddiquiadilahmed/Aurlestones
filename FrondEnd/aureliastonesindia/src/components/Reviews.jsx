import React, { useState } from 'react';
import './Reviews.css';

// --- SVG Icon Components ---
const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

// --- Sample Review Data ---
const reviewData = [
  {
    title: "Rudraksha spiritual Vibes",
    text: "The quality of the Rudraksha beads is amazing, with a natural and authentic feel. It has a strong spiritual energy, and I feel a sense of peace while wearing it.",
    author: "Misbah Sayyed"
  },
  {
    title: "gemstones and Rudraksha",
    text: "Best place for natural gemstones and Rudraksha. Excellent quality, reasonable prices, and great customer support.",
    author: "Deepak Singla"
  },
  {
    title: "Rudraksha spiritual Vibes",
    text: "Received my Rudraksha on time, and it was beautifully packed. The beads are genuine and radiate strong spiritual vibes!",
    author: "Md. Atheeqh"
  },
  {
    title: "Amazing Quality",
    text: "I was skeptical at first, but the quality speaks for itself. The energy is palpable. Highly recommended for anyone on a spiritual path.",
    author: "Priya Sharma"
  }
];


const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    // Prevent going to a negative index
    const newIndex = Math.max(currentIndex - 1, 0);
    setCurrentIndex(newIndex);
  };

  const handleNext = () => {
    // Prevent going beyond the last possible slide
    // Last slide index is (total items - number of visible cards)
    const newIndex = Math.min(currentIndex + 1, reviewData.length - 3);
    setCurrentIndex(newIndex);
  };

  return (
    <section className="reviews-section">
      <div className="reviews-header">
        <h2>Let customers speak for us</h2>
        <div className="overall-rating">
          {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
        </div>
        <p className="reviews-summary">
          from 11 reviews <CheckIcon />
        </p>
      </div>

      <div className="slider-container">
        <button onClick={handlePrev} className="slider-arrow prev" disabled={currentIndex === 0}>
          <ChevronLeftIcon />
        </button>
        
        <div className="slider-wrapper">
          <div className="slider-track" style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}>
            {reviewData.map((review, index) => (
              <div key={index} className="review-card">
                <div className="card-rating">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                </div>
                <h3>{review.title}</h3>
                <p>"{review.text}"</p>
                <span className="author-name">{review.author}</span>
              </div>
            ))}
          </div>
        </div>

        <button onClick={handleNext} className="slider-arrow next" disabled={currentIndex >= reviewData.length - 3}>
          <ChevronRightIcon />
        </button>
      </div>
    </section>
  );
};

export default Reviews;