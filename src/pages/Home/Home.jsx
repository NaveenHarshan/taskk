import React from "react";

import "../Home/Home.css";
import image from "../../assets/image.avif";

import search from "../../assets/search.png";

import Category from "../../Components/Category/Category.jsx";

const Home = () => {
  return (
    <>
      <div className="Home">
        <div className="banner">
          <img src={image} alt="Image 1" />
          <div className="search-content">
            <h1>Precision Parts, Trusted Performance </h1>
          </div>
          <input type="text" placeholder="Search Product..." />
          <button>
            <img className="search-icon" src={search} alt="Search Icon" />
          </button>
        </div>

      </div>
      <Category/>
    </>
  );
};

export default Home;
