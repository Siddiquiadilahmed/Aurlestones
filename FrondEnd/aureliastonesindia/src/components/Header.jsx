import React, { useState } from "react";
import "./Header.css";
import { FaGem, FaSeedling, FaHandsClapping, FaCalculator, FaBook, FaDiamond } from "react-icons/fa6";
import { Link} from 'react-router-dom';

function Header() {
  const [activeNavContent, setActiveNavContent] = useState(null);

  return (
    <>
      <header className="navbar">
        <div className="logo">
          
          <span>AureliaStonesIndia</span>
        </div>

        <nav className="nav-links">
          {/* Gemstones Dropdown Container */}
          <div
            className="nav-dropdown-container"
            onMouseEnter={() => setActiveNavContent('gemstones')}
            onMouseLeave={() => setActiveNavContent(null)}
          >
            <div className="nav-item">
              <a 
                href="/gemstone" 
                className={`nav-link ${activeNavContent === 'gemstones' ? 'active-nav-link' : ''}`}
              >
                <FaGem className="nav-icon" /> Gemstones
              </a>
            </div>

            {activeNavContent === 'gemstones' && (
              <div className="mega-menu-content-wrapper">
                <div className="mega-menu">
                  <div className="mega-column">
                    <h4>RASHI RATNA</h4>
                    <ul>
                      <li>Yellow Sapphire/Pukhraj</li>
                      <li>Blue Sapphire/Neelam</li>
                      <li>Ruby/Manik</li>
                      <li>Emerald/Panna</li>
                      <li>Red Coral/Moonga</li>
                      <li>Hessonite/Gomed</li>
                      <li>Diamond</li>
                      <li>Opal</li>
                      <li>Cat's Eye</li>
                      <li>Natural Pearl</li>
                    </ul>
                  </div>
                  <div className="mega-column">
                    <h4>SEMIPRECIOUS STONE</h4>
                    <ul>
                      <li>Amethyst</li>
                      <li>Turquoise/Firoza</li>
                      <li>Iolite/Neeli</li>
                      <li>Pitambari Neelam</li>
                      <li>Citrine/Sunela</li>
                      <li>Garnet</li>
                    </ul>
                  </div>
                  <div className="mega-column">
                    <h4>OTHER GEMS</h4>
                    <ul>
                      <li>Tiger's Eye</li>
                      <li>Jasper</li>
                      <li>Moonstone</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Rudraksha Dropdown Container */}
          <div
            className="nav-dropdown-container"
            onMouseEnter={() => setActiveNavContent('rudraksha')}
            onMouseLeave={() => setActiveNavContent(null)}
          >
            <div className="nav-item">
              <a 
                href="/rudraksha" 
                className={`nav-link ${ activeNavContent === 'rudraksha' ? 'active-nav-link' : ''}`}
              >
                <FaSeedling className="nav-icon" /> Rudraksha
              </a>
            </div>

            {activeNavContent === 'rudraksha' && (
              <div className="rudraksha-list-container">
                <div className="rudraksha-grid">
                  {/* Rudraksha items */}
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 1" />
                    <span className="rudraksha-name">1 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 2" />
                    <span className="rudraksha-name">2 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 3" />
                    <span className="rudraksha-name">3 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 4" />
                    <span className="rudraksha-name">4 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 5" />
                    <span className="rudraksha-name">5 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 6" />
                    <span className="rudraksha-name">6 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 7" />
                    <span className="rudraksha-name">7 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 8" />
                    <span className="rudraksha-name">8 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 9" />
                    <span className="rudraksha-name">9 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 10" />
                    <span className="rudraksha-name">10 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 11" />
                    <span className="rudraksha-name">11 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 12" />
                    <span className="rudraksha-name">12 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 13" />
                    <span className="rudraksha-name">13 Mukhi Rudraksha (Nepali)</span>
                  </div>
                  <div className="rudraksha-item">
                    <img src="https://via.placeholder.com/24x24/c48d67" alt="Rudraksha 14" />
                    <span className="rudraksha-name">14 Mukhi Rudraksha (Nepali)</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="nav-item">
            <a href="/bracelets" className="nav-link">
              <FaHandsClapping className="nav-icon" /> Bracelets
            </a>
          </div>
          <div className="nav-item">
            <a href="/calculator" className="nav-link">
              <FaCalculator className="nav-icon" /> Calculators
            </a>
          </div>
          <div className="nav-item">
            <a href="aboutus" className="nav-link">
              <FaBook className="nav-icon" /> Our Story
            </a>
          </div>
        </nav>

        <div className="right-links">
          <a href="/login">Login</a>
          <a href="/register">Register</a>
          <a href="/search">Search</a>
          <a href="/cart">Cart (0)</a>
        </div>
      </header>
    </>
  );
}

export default Header;