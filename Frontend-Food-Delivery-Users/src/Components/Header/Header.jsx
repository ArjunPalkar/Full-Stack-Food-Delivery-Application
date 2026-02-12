import React from 'react';
import { Link } from 'react-router-dom';
import "./Header.css";

export const Header = () => {
  return (
    <div className="header-container">
      <div className="header-jumbotron">
        <div className="header-content">
          <div className="header-text">
            <h1 className="header-title">
              Order Your Favorite <span className="highlight">Food</span> Here
            </h1>
            <p className="header-subtitle">
              Discover the Best Food and Drinks in Mumbai
            </p>
            <Link to="/explorefood" className="explore-btn">
              Explore Menu
            </Link>
          </div>
          <div className="header-image">
            <div className="image-card">
              <div className="image-overlay">
                <h3>Order Fast    Eat Fresh</h3>
                <p className="image-description">
                  Enjoy your favorite meals without stepping out of your home with our fast and easy 
                  food delivery service connecting you to the best restaurants around you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};