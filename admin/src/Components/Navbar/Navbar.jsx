import React from 'react'
import './Navbar.css'
import navlogo from "../../assets/nav-logo.png";
import navProfile from "../../assets/images.jpg";
const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='nav-left'>
      <img src={navlogo} alt="logo" className="nav-logo" /> 
      <div className='nav-text'>
        <h2>SHOPPER</h2>
        <span>Admin Panel</span>
      </div>
      </div>
      <div className='nav-right'>
      <img src={navProfile} className='nav-profile' alt="profile" />
      <span className="dropdown-icon">▾</span>
    </div>
    </div>
  )
}

export default Navbar
