import React from 'react';
import Footer from "../components/Footer";
import Header from '../components/Header';
import './Aboutus.css';
import FaqAndPress from '../components/FaqAndPress';
import Reviews from '../components/Reviews';
import PressLogo from '../components/PressLogo';
function Aboutus() {
    return (
        <>
{/* <div class="top-bar">
  <div class="top-left">
    <i class="fa-solid fa-headset"></i>
    <span>Call us on: 7387391066</span>
  </div>
  <div class="top-right">
    <span>Pan India Free Delivery</span>
  </div>
</div> */}

{/* <!-- Announcement Bar --> */}
{/* <div class="announcement-bar">
  <marquee behavior="scroll" direction="left">
    All our Products are 100% Certified and Energised. 
    &nbsp;&nbsp;&nbsp;&nbsp; To know your right Gemstone 
    <strong>"Click Here"</strong>
    &nbsp;&nbsp;&nbsp;&nbsp; All our Products are 100% Certified and Energised.
  </marquee>
</div> */}
    <Header/>         

    <div className="about-us-container">
      <h1 className="about-us-heading">About us</h1>

      <p className="about-us-intro">
        Step into Divinelane, where gemstones, rudraksha, and crystals aren’t just things to wear—they’re little pieces of magic with their own tales to tell. Our name is more than a label; it’s an invitation to a life-changing adventure, blending the earth’s natural power with the secrets of ancient ways.
      </p>

      <h2 className="section-heading">How We Began</h2>
      <p className="section-content">
        Divinelane came to life because we’re fascinated by the wonder of gemstones and the deep vibe of rudraksha. We don’t see jewelry as just something pretty—it’s a friend that walks with you, showing who you are and helping you feel good inside.
      </p>

      <h2 className="section-heading">Our Vision</h2>
      <p className="section-content">
        We believe every gemstone and rudraksha holds a spark of something bigger. At Divinelane, we pick each one to light up your life—not just with how it looks, but with the special energy it brings. It’s about connecting your everyday world to something deeper and more meaningful.
      </p>

         <h2 className="section-heading">What We Create</h2>
      <p className="section-content">
        Everything we make at Divinelane is shaped by hand with love and attention. We keep the natural beauty alive while adding the strength of the earth and the lessons from long ago. Quality matters to us, so you get something real—more than jewelry, it’s a piece of your path.
      </p>


         <h2 className="section-heading">Why We’re Different</h2>
      <p className="section-content">
        Divinelane isn’t just about selling beautiful things. It’s about building a bond with you. We know gemstones can change how you feel, and we’re here to help you find the right one—maybe a crystal to soothe you, a rudraksha for strength, or a gemstone that feels like it’s yours alone.
      </p>

        <h2 className="section-heading">Join the Adventuret</h2>
      <p className="section-content">
       Come discover Divinelane! Every crystal, gemstone, and rudraksha we offer is a step into a bigger story—a chance to feel balanced and alive. Let us guide you to the one that fits your life perfectly. Your journey starts here!
      </p>
    </div>
    <Reviews/>
      <FaqAndPress/>
        </>
  
    
    );
}
export default Aboutus;