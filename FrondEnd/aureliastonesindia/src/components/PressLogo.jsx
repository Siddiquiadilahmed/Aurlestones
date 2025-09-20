import React, { useState } from 'react';

import img1 from '../assets/images/download.png';
import img2 from '../assets/images/download_1.png';
import img3 from '../assets/images/download_2.png';
import img4 from '../assets/images/cropped-31.png';
import img5 from '../assets/images/cropped-50.png';
import img6 from '../assets/images/cropped-40.png';
import img7 from '../assets/images/cropped-08.png';
import './FaqAndPress.css';

const pressLogos = [
  { src: img1, alt: "Google News" },
  { src: img2, alt: "Yahoo News" },
  { src: img3, alt: "ANI News India" },
  { src: img4, alt: "Rajasthan Headlines" },
  { src: img5, alt: "Nagaland News 24x7" },
  { src: img6, alt: "Mizoram News" },
  { src: img7, alt: "Latest News Karnataka" }
];

function PressLogo(){
    return(
        <>
        <div className='page-container'>
        <section className="press-section">
        <h2 className="press-title">Press Brand</h2>
        <div className="press-logos">
          {pressLogos.map((logo, index) => (
            <img key={index} src={logo.src} alt={logo.alt} />
          ))}
        </div>
      </section>
      </div>
        </>
    );
}

export default PressLogo;