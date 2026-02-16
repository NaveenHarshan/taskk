import React from "react";

import motor from "../../assets/motor.png";
import cart from "../../assets/cart.png";

import "../Category/Category.css";

const Category = () => {
  return (
    <>
    <div className="Category">
      <h1>Shop by Categories</h1>
      <ul className="list">
        <li>
          <img src={motor} alt="" />
          <p>Relay and Contactors</p>
        </li>
        <li>
          <img src={motor} alt="" />
          <p>Elevator Controllers</p>
        </li>
        <li>
          <img src={motor} alt="" />
          <p>COP and LOP</p>
        </li>
        <li>
          <img src={motor} alt="" />
          <p>Elevator Board</p>
        </li>
        <li>
          <img src={motor} alt="" />
          <p>Cable and Connectors</p>
        </li>
        <li>
          <img src={motor} alt="" />
          <p>Switches</p>
        </li>
        <li>
          <img src={motor} alt="" />
          <p>Encoder</p>
        </li>
      </ul>
    </div>
    <div className="Arrival">

        <h1>New Arrivals</h1>
        <ul className="arrival-list">
            <li><p className="heading">
                Elevator Controlers</p>
                <p className="desc">
                    Elevator Traction Wheel Traction Wheel Traction Wheel Traction</p>
                    <img src={motor} alt="" />
                    <div className="bottom">
                        <p className="Price"> AED 1,446</p>
                        <img src={cart} alt="" />
                    </div>
                    </li>
            <li><p className="heading">
                Elevator Controlers</p>
                <p className="desc">
                    Elevator Traction Wheel Traction Wheel Traction Wheel Traction</p>
                    <img src={motor} alt="" />
                    <div className="bottom">
                        <p className="Price"> AED 1,446</p>
                        <img src={cart} alt="" />
                    </div>
                    </li>
            <li><p className="heading">
                Elevator Controlers</p>
                <p className="desc">
                    Elevator Traction Wheel Traction Wheel Traction Wheel Traction</p>
                    <img src={motor} alt="" />
                    <div className="bottom">
                        <p className="Price"> AED 1,446</p>
                        <img src={cart} alt="" />
                    </div>
                    </li>
            <li><p className="heading">
                Elevator Controlers</p>
                <p className="desc">
                    Elevator Traction Wheel Traction Wheel Traction Wheel Traction</p>
                    <img src={motor} alt="" />
                    <div className="bottom">
                        <p className="Price"> AED 1,446</p>
                        <img src={cart} alt="" />
                    </div>
                    </li>
        </ul>
    </div>
    </>
    
  );
};

export default Category;
