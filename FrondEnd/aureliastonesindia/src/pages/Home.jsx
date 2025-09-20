import FaqAndPress from '../components/FaqAndPress';
import Header from '../components/Header';
import Rating from '../components/Reviews';
import './Home.css';

import img1 from "../assets/images/banner.webp"
import img2 from '../assets/images/img2.jpg';
import img3 from '../assets/images/img1.jpg';
import img4 from '../assets/images/GJEPEC_15.png';
import img5 from '../assets/images/img3.png';
import img6 from '../assets/images/img4.png';
import img7 from '../assets/images/img5.png';
import img8 from '../assets/images/img6.png';
import img9 from '../assets/images/img7.jpg';
import img10 from '../assets/images/img8.jpg';
import img11 from '../assets/images/img9.jpg';
import img12 from '../assets/images/img10.jpg';
import img13 from '../assets/images/img11.jpg';

// react-slick imports
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PressLogo from '../components/PressLogo';

function Home() {
  const settings = {
   dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,   // 5 sec delay
    cssEase: "ease-in-out", // smooth scroll
    arrows: true,           // left-right arrows visible
    pauseOnHover: false,    
  };

  return (
    <>
      

      <Header />

       {/* Image Slider */}
      <div className="slider-container">
        <Slider {...settings}>
          <div>
            <img src={img2} alt="slide1" className="slider-img" />
          </div>
          <div>
            <img src={img10} alt="slide2" className="slider-img" />
          </div>
          <div>
            <img src={img11} alt="slide3" className="slider-img" />
          </div>
          <div>
            <img src={img12} alt="slide4" className="slider-img" />
          </div>
          <div>
            <img src={img13} alt="slide5" className="slider-img" />
          </div>
        </Slider>
      </div>

      {/* Sample Content Sections */}
      {/* <div className="image-slider">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
      </div> */}

      <div className="gemstone">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
      </div>

      <div className="member">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
      </div>

      {/* Features + CTA Section */}
      <div className="features-cta-section">
        <div className="features-grid">
          <div className="feature-item">
            <img src={img6} alt="Guarantee of Purity" />
            <p>Guarantee of Purity</p>
          </div>
          <div className="feature-item">
            <img src={img5} alt="Abhimantrit Product" />
            <p>100% Abhimantrit Product</p>
          </div>
          <div className="feature-item">
            <img src={img7} alt="Ethically Sourced" />
            <p>Ethically Sourced</p>
          </div>
          <div className="feature-item">
            <img src={img8} alt="Free Shipping" />
            <p>Free Shipping</p>
          </div>
        </div>

        <div className="cta-banner">
          <h2 className="cta-text">Know Your Lucky Gemstone</h2>
          <button className="cta-button">CHECK NOW!</button>
        </div>
      </div>

      {/* Category / Images */}
      <img src={img4} className='imgban' alt="banner" />
      <div>
        <p>Crystals & Trees — Balance is nature’s greatest gift</p>
        <img src={img2} alt="banner" />
        <img src={img3} alt="banner" />
      </div>

      <img src={img1} alt="banner" />

      <FaqAndPress />
      <PressLogo/>
      <Rating />
    </>
  );
}

export default Home;
