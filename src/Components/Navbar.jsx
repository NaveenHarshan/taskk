import React from 'react'

import './Navbar/Navbar.css'

import logo from '../assets/logo.png'

import bell from '../assets/bell.png'
import cart from '../assets/cart.png'
import user from '../assets/user.png'
import  heart from '../assets/heart.png'

const Navbar = () => {

  return (
    <div className='Navbar'>
        <img src={logo} alt="Logo" />
        <ul className="link">
            <li>Home</li>
            <li>About</li>
            <li>Category</li>
            <li>Insights</li>
            <li>ContactUs</li>
        </ul>
        <div className="right">
            <img src={bell} alt="Bell" />
            <img src={cart} alt="Search" />
            <img src={heart} alt="Heart" />
            <img src={user} alt="Cart" />

            <button>Bulk Enquiry</button>
        </div>

    </div>
  )
}

export default Navbar