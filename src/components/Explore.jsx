import React from 'react';
import { useNavigate } from 'react-router-dom';

// This is the complete Explore component, rewritten to use standard CSS
// to ensure it renders correctly without any external dependencies like Tailwind.
const Explore = () => {
  const navigate=useNavigate();
  return (
    <>
      {/* The style tag contains all the CSS rules for the component. */}
      {/* This ensures the styling is self-contained and works everywhere. */}
      <style>
        {`
        .explore-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          font-family: 'Inter', sans-serif;
          background-color: white; /* Ensures the background for the cards is white */
        }

        .explore-header {
          width: 100%;
          background-color: #401A13;
          height: 10rem; /* 160px */
          display: flex;
          align-items: center;
          justify-content: center;
          border-bottom-left-radius: 1.25rem; /* 20px */
          border-bottom-right-radius: 1.25rem; /* 20px */
          margin-bottom: 2rem; /* 32px */
          max-width: 1920px;
        }

        @media (min-width: 768px) {
          .explore-header {
            height: 12rem; /* 192px */
          }
        }
        
        .header-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }

        .dashed-line {
          border-top: 2px dashed white;
          opacity: 0.5;
          width: 6rem; /* 96px */
        }
        
        @media (min-width: 640px) {
          .dashed-line {
            display: block;
            width: 8rem; /* 128px */
          }
        }

        @media (min-width: 1024px) {
          .dashed-line {
            width: 12rem; /* 192px */
          }
        }

        .header-title {
          color: white;
          font-size: 1.25rem;
          font-weight: bold;
        }

        @media (min-width: 640px) {
          .header-title {
            font-size: 1.5rem;
          }
        }

        @media (min-width: 768px) {
          .header-title {
            font-size: 1.875rem;
          }
        }

        .menu-container {
          width: 100%;
          max-width: 1280px;
          margin-left: auto;
          margin-right: auto;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          justify-items: center;
        }
        
        @media (min-width: 640px) {
          .menu-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }
        }

        @media (min-width: 1024px) {
          .menu-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
          }
        }

        .menu-card {
          position: relative;
          width: 100%;
          max-width: 24rem; /* 384px */
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: transform 0.3s ease-in-out;
          cursor: pointer;
        }

        .menu-card:hover {
          transform: scale(1.05);
        }

        .menu-image-container {
          width: 100%;
          height: 15rem; /* 240px */
        }
        
        .menu-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .menu-title-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 1rem;
          text-align: center;
          background-color: rgba(217, 217, 217, 0.78);
          color: black;
          font-size: 1.25rem;
          font-weight: 600;
        }
        `}
      </style>

      {/* Main container with the white background */}
      <div className="explore-wrapper" onClick={()=>navigate('/menu')}
      style={{cursor:"pointer"}}>
        
        {/* The header section */}
        <div className="explore-header">
          <div className="header-content">
            <h1 className="header-title">
              Explore Our Cloffy Menu
            </h1>
          </div>
        </div>
        
        {/* The content area for the menu items */}
        <div className="menu-container">
          <div className="menu-grid">
            
            {/* Drinks Category Card */}
            <div className="menu-card">
              <div className="menu-image-container">
                <img
                  src="drinks.png"
                  alt="Fresh drinks and beverages"
                  className="menu-image"
                />
              </div>
              <div className="menu-title-overlay">
                <h3>Drinks</h3>
              </div>
            </div>
            
            {/* Bowls Category Card */}
            <div className="menu-card">
              <div className="menu-image-container">
                <img
                  src="bowls.png"
                  alt="Healthy bowls and salads"
                  className="menu-image"
                />
              </div>
              <div className="menu-title-overlay">
                <h3>Bowls</h3>
              </div>
            </div>
            
            {/* Air-Fried Snacks Category Card */}
            <div className="menu-card">
              <div className="menu-image-container">
                <img
                  src="airfried.png"
                  alt="Air-fried healthy snacks"
                  className="menu-image"
                />
              </div>
              <div className="menu-title-overlay">
                <h3>Air-Fried Snacks</h3>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </>
  );
};

export default Explore;