import React, { useState } from 'react';
import './FaqAndPress.css';

// --- Icon Components ---
const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);
const MinusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);


// --- Data for the component ---
const faqData = [
  {
    question: "Do you ship overseas?",
    answer: "Yes, we ship all over the world. Shipping costs will apply, and will be added at checkout. We run discounts and promotions all year, so stay tuned for exclusive deals."
  },
  {
    question: "How long will it take to get my orders?",
    answer: "It depends on where you are. Orders processed here will take 5-7 business days to arrive. Overseas deliveries can take anywhere from 7-16 days. Delivery details will be provided in your confirmation email."
  },
  {
    question: "Any question?",
    answer: "You can contact us through our contact page! We will be happy to assist you."
  }
];




// --- FAQ Item Component ---
const FaqItem = ({ item, isOpen, onClick }) => {
  return (
    <div className="faq-item">
      <div className={`faq-question ${isOpen ? 'open' : ''}`} onClick={onClick}>
        <span>{item.question}</span>
        <span className="faq-icon">
          {isOpen ? <MinusIcon /> : <PlusIcon />}
        </span>
      </div>
      <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
        <p>{item.answer}</p>
      </div>
    </div>
  );
};


// --- Main Component ---
const FaqAndPress = () => {
  const [openIndex, setOpenIndex] = useState(0); // First item is open by default

  const handleItemClick = (index) => {
    setOpenIndex(openIndex === index ? null : index); // Toggle or set new index
  };

  return (
    <div className="page-container">
      {/* FAQ Section */}
      <section className="faq-section">
        {faqData.map((item, index) => (
          <FaqItem
            key={index}
            item={item}
            isOpen={openIndex === index}
            onClick={() => handleItemClick(index)}
          />
        ))}
      </section>      
    </div>
  );
};

export default FaqAndPress;