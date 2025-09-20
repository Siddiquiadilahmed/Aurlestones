import React, { useState } from "react";
import "./Footer.css";
import img1 from "../assets/images/gpay.svg";
import img2 from "../assets/images/paytm.svg";
import img3 from "../assets/images/phonepe.svg";
import img4 from "../assets/images/Mastercard.png";
import img5 from "../assets/images/Visa.png";
import img6 from "../assets/images/Rupay.png";

// Social SVG Icons
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.676 0H1.324C.593 0 0 .593 0 1.324v21.352C0 23.407.593 24 1.324 24h11.494v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.324V1.324C24 .593 23.407 0 22.676 0z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.012-3.584.07-4.85c.148-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.74 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.74 0 12s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.74 24 12 24s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98C23.986 15.667 24 15.26 24 12s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.26 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"></path>
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
  </svg>
);

const Footer = () => {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="footer-wrapper">
      <footer className="footer-container">
        <div className="footer-main">
          <div className="footer-column">
            <img
              src="/images/tmp_0ea2fedd-bd51-4c5b-aecf-690d95898951_1_1.png"
              alt="AureliaStonesIndia"
              className="footer-logo"
            />
            <ul className="footer-links-special">
              <li><a href="#">Top Gemstones Benefits</a></li>
              <li><a href="#">All you need to know about Rudraksha</a></li>
              <li><a href="#">Rudraksha to wear as per your Zodiac/Rashi Sign</a></li>
              <li><a href="#">Types of Rudraksha and Their Benefits</a></li>
              <li><a href="#">Are you looking to find an authentic gemstone in India?</a></li>
              <li><a href="#">Gaurishankar Rudraksha for a love like Shiv and Parvati</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><a href="#">About us</a></li>
              <li><a href="#">Contact us</a></li>
              <li><a href="#">Bulk Order</a></li>
              <li><a href="#">Blogs</a></li>
              <li><a href="#">Carat to Ratti Calculator</a></li>
              <li><a href="#">Bracelet Calculator</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Help</h4>
            <ul className="footer-links">
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Refund Policy</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms and conditions</a></li>
              <li><a href="#">Customer reviews</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Newsletter</h4>
            <p>Sign up to our newsletter to receive exclusive offers.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="E-mail" />
              <div className="subscribe-box">
                <button type="submit" className="subscribe-btn">SUBSCRIBE</button>
              </div>
            </form>
          </div>
        </div>

        <div className="footer-social">
          <a href="#" aria-label="Facebook"><FacebookIcon /></a>
          <a href="#" aria-label="Instagram"><InstagramIcon /></a>
          <a href="#" aria-label="YouTube"><YoutubeIcon /></a>
        </div>

        <div className="footer-bottom">
          <div className="payment-icons">
            <img src={img1} alt="Google Pay" />
            <img src={img4} alt="MasterCard" />
            <img src={img3} alt="Phone Pay" />
            <img src={img6} alt="RuPay" />
            <img src={img2} alt="Paytm" />
            <img src={img5} alt="Visa" />
          </div>
          <p className="copyright">Copyright © 2025 - AureliaStonesIndia. All right reserved</p>
        </div>
      </footer>

      {/* WhatsApp Chat */}
      <div id="whatsapp-chat">
        <div
          id="chat-button"
          onClick={() => setChatOpen(!chatOpen)}
          style={{ cursor: "pointer" }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="Chat with us"
          />
        </div>

        {chatOpen && (
          <div className="chat-popup">
            <div className="chat-header">
              <span>WhatsApp</span>
              <span className="close-popup" onClick={() => setChatOpen(false)}>&times;</span>
            </div>
            <div className="chat-body">
              <p>Chat Now</p>
              <a
                href="https://wa.me/918811779966"
                target="_blank"
                rel="noopener noreferrer"
                className="chat-now-btn"
              >
                Start Chat
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Footer;
